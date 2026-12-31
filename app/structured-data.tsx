import { organizationId, siteUrl, websiteId } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function StudioIdentity() {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": organizationId,
        name: "Nexlytic", url: siteUrl("/"),
        logo: siteUrl("/nexlytic.svg"), image: siteUrl("/nexlytic-studio.jpg"),
        email: "hello@nexlytic.de", telephone: "+4917670767725",
        address: { "@type": "PostalAddress", addressLocality: "München", addressCountry: "DE" },
        founder: {
          "@type": "Person", "@id": siteUrl("/#about-saman"),
          name: "Saman Pouryaghma", jobTitle: "Founder",
        },
      },
      {
        "@type": "WebSite", "@id": websiteId, url: siteUrl("/"),
        name: "Nexlytic", inLanguage: ["en", "de"], publisher: { "@id": organizationId },
      },
    ],
  }} />;
}

export function ServiceData({ path, name, description, parent }: {
  path: string; name: string; description: string; parent?: {name:string; path:string};
}) {
  const url = siteUrl(path);
  const trail = path.startsWith("/de/")
    ? [["Startseite", "/de"], ["Leistungen", "/de/services"], [name, path]]
    : [["Home", "/"], ["Services", "/services"], [name, path]];
  if (parent) trail.splice(-1, 0, [parent.name, parent.path]);
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#webpage", url, name, description,
        inLanguage: path.startsWith("/de/") ? "de" : "en",
        isPartOf: { "@id": websiteId }, mainEntity: { "@id": url + "#service" },
        breadcrumb: { "@id": url + "#breadcrumbs" },
      },
      {
        "@type": "Service", "@id": url + "#service", url, name, description,
        serviceType: name,
        provider: { "@id": organizationId },
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
        itemListElement: trail.map(([label, href], i) => ({
          "@type": "ListItem", position: i + 1, name: label, item: siteUrl(href),
        })),
      },
    ],
  }} />;
}
