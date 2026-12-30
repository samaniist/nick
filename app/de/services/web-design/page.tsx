import WebDesignPage, { webDesignMetadata } from "@/app/(en)/services/web-design/web-design";

export const metadata = webDesignMetadata("de");

export default function Page() {
  return <WebDesignPage lang="de"/>;
}
