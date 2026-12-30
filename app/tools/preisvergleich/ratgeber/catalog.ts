import { automation } from "./automation";
import { einkauf } from "./einkauf";
import { excelGuides } from "./excel-guides";
import { platforms } from "./platforms";

export const toolPath = "/tools/preisvergleich";
export const guidePath = (slug: string) => toolPath + "/ratgeber/" + slug;
export const groups = [
  { title: "Einkauf", entries: einkauf },
  { title: "Excel & Kalkulation", entries: excelGuides },
  { title: "Shops & Automatisierung", entries: [automation, ...platforms] },
];
export const guides = groups.flatMap(group => group.entries);
export const number = (index: number) => String(index + 1).padStart(2, "0");
