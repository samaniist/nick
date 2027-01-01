import type {Lang} from "@/lib/i18n";
import type {AmazonKind} from "@/app/(en)/services/amazon/content";
import type {Specialty} from "@/app/(en)/services/shopify/specialties/catalog";

type Offer = {
  en:string; de:string; amount:number; start?:boolean; month?:boolean; target:string;
  action?:[string,string]
};

const amazon = {
  agency: {en:"Listing audit · one ASIN",de:"Listing-Audit · eine ASIN",amount:149,target:"audits"},
  "product-images": {en:"7 images · one product",de:"7 Bilder · ein Produkt",amount:590,target:"individual",action:["Request a gallery","Galerie anfragen"]},
  "listing-optimization":{en:"Listing audit",de:"Listing-Audit",amount:149,target:"audits"},
  ppc:{en:"Audit · up to 10 campaigns",de:"Audit · bis zu 10 Kampagnen",amount:390,target:"audits"},
  "aplus-content":{en:"5 Standard A+ modules",de:"5 Standard-A+ Module",amount:690,target:"individual",action:["Plan my A+ content","A+ Content anfragen"]},
  "brand-store":{en:"Storefront · up to 10 products",de:"Startseite · bis 10 Produkte",amount:890,target:"stores"},
  "catalog-management":{en:"Variation repair",de:"Variantenkorrektur",amount:390,start:true,target:"individual",action:["Review my variants","Varianten prüfen lassen"]},
  "account-management":{en:"PPC management",de:"PPC-Betreuung",amount:790,month:true,target:"monthly"},
} satisfies Record<AmazonKind,Offer>;

const shopify = {
  agency:{en:"New store",de:"Neuer Shop",amount:1290,start:true,target:"build-pricing",action:["Free store review","Kostenloser Shop-Check"]},
  development:{en:"Shopify build",de:"Shop-Aufbau",amount:1290,start:true,target:"build-pricing"},
  "speed-optimization":{en:"Mobile speed audit",de:"Mobiles Speed-Audit",amount:290,target:"audits"},
  seo:{en:"SEO audit · up to 50 URLs",de:"SEO-Audit · bis 50 URLs",amount:690,target:"audits"},
  "conversion-optimization":{en:"Conversion audit",de:"Conversion-Audit",amount:490,target:"audits"},
  "product-import":{en:"Pilot · up to 25 products",de:"Testimport · bis 25 Produkte",amount:350,target:"projects",action:["Plan a test import","Testimport anfragen"]},
  "theme-customization":{en:"Custom Liquid section",de:"Eigener Liquid-Abschnitt",amount:590,target:"projects",start:true,action:["Request a section","Abschnitt anfragen"]},
  maintenance:{en:"Shopify Care",de:"Shopify Care",amount:390,month:true,target:"support"},
} satisfies Record<Specialty|"agency",Offer>;

export type Focus = ({brand:"amazon";slug:AmazonKind}|{brand:"shopify";slug:Specialty|"agency"}) & {lang:Lang};

export function describe(props:Focus){
  const {lang,slug,brand}=props;
  const item:Offer = props.brand==="amazon" ? amazon[props.slug] : shopify[props.slug];
  const de=lang==="de";
  const price=new Intl.NumberFormat(de?"de-DE":"en-IE",{style:"currency",currency:"EUR",minimumFractionDigits:0,maximumFractionDigits:0}).format(item.amount);
  const label= (item.start ? (de?"ab ":"from ") : "") + price + (item.month?(de?" / Monat":" / month"):"");
  const isShop=brand==="shopify";
  const review = isShop && slug==="agency";
  const plans = ["build-pricing","support","monthly","stores"].includes(item.target);
  const action=item.action?.[de?1:0] ?? (plans ? (de?"Pakete vergleichen":"Compare plans") :
    (slug==="agency"||slug==="listing-optimization") ? (de?"Online buchen":"Book online") : (de?"Audit buchen":"Book an audit"));
  const jump=review?"#contact-review":item.action?"#contact":"#"+item.target;
  return {item, label, action, jump, de, review, isShop};
}
