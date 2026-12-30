import ToolPage, { toolMetadata } from "@/app/tools/_kit/page-shell";

export const metadata = toolMetadata("verkaufspreis", "en");

export default function Page() {
  return <ToolPage kind="verkaufspreis" lang="en"/>;
}
