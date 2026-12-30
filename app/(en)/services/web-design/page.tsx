import WebDesignPage, { webDesignMetadata } from "@/app/(en)/services/web-design/web-design";

export const metadata = webDesignMetadata("en");

export default function Page() {
  return <WebDesignPage lang="en"/>;
}
