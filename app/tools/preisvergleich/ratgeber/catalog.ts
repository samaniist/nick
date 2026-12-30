import { localize, type Lang } from "@/lib/i18n";
import { automation } from "./automation";
import { einkauf } from "./einkauf";
import { excelGuides } from "./excel-guides";
import { platforms } from "./platforms";
import { purchasing } from "./en/purchasing";
import { spreadsheets } from "./en/spreadsheets";
import { shops } from "./en/shops";

export const toolPath = "/tools/preisvergleich";
// Both translations share an internal key. Only the public URL changes.
export const guidePath = (slug: string, lang: Lang = "de") => localize(toolPath + "/ratgeber/" + slug, lang);
export const groups = [
  { title: "Einkauf", entries: einkauf },
  { title: "Excel & Kalkulation", entries: excelGuides },
  { title: "Shops & Automatisierung", entries: [automation, ...platforms] },
];
const englishGroups = [
  { title: "Purchasing", entries: purchasing },
  { title: "Excel & pricing", entries: spreadsheets },
  { title: "Shops & automation", entries: shops },
];
export const guides = groups.flatMap(group => group.entries);
const englishGuides = englishGroups.flatMap(group => group.entries);
export const getGroups = (lang: Lang) => lang === "en" ? englishGroups : groups;
export const getGuides = (lang: Lang) => lang === "en" ? englishGuides : guides;
export const number = (index: number) => String(index + 1).padStart(2, "0");
