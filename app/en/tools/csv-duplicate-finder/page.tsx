import ToolPage, { toolMetadata } from "@/app/tools/_kit/page-shell";

export const metadata = toolMetadata("duplikate", "en");

export default function Page() {
  return <ToolPage kind="duplikate" lang="en"/>;
}
