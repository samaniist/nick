import PricePage, { priceMetadata } from "./price-page";

export const metadata = priceMetadata("de");

export default function Page() {
  return <PricePage lang="de"/>;
}
