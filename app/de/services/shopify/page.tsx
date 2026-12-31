import Shop, {shopMetadata} from "@/app/(en)/services/shopify/store";
export const metadata=shopMetadata("de");
export default function Page(){return <Shop lang="de"/>;}
