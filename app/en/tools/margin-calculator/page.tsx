import ToolPage, { toolMetadata } from "@/app/tools/_kit/page-shell";

export const metadata = toolMetadata("marge", "en");

export default function Page() {
  return <ToolPage kind="marge" lang="en"/>;
}
