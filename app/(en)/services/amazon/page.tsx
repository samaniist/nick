import SpecialistService, { specialtyMetadata } from "@/app/(en)/services/_specialists/service";

const service = {kind: "amazon", lang: "en"} as const;
export const metadata = specialtyMetadata(service);

export default function Page() {
  return <SpecialistService {...service} />;
}
