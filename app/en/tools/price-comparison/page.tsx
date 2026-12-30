import PricePage, { priceMetadata } from "@/app/tools/preisvergleich/price-page";

export const metadata = priceMetadata("en");

export default function Page() {
  return <PricePage lang="en"/>;
}
