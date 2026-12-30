import type { Lang } from "@/lib/i18n";

export type Mode = "marge" | "verkaufspreis";
export type Field = "cost" | "fixed" | "price" | "target" | "fee" | "discount" | "vat";
export type Values = Record<Field,string>;
export const empty: Values = { cost:"", fixed:"", price:"", target:"", fee:"", discount:"", vat:"" };
export function sample(mode: Mode): Values {
  return mode === "marge"
    ? { ...empty, cost:"60", price:"100", fixed:"5", fee:"10" }
    : { ...empty, cost:"32", target:"30", fixed:"3", fee:"10", discount:"5" };
}

// All monetary inputs are cents. Percentage inputs use basis points.
// Require a decimal part for grouped amounts to avoid treating 1.234 as €1,234.
export function parseNumber(value: string, lang: Lang = "de") {
  const clean = value.trim();
  const grouped = /^[1-9]\d{0,2}(?:\.\d{3})+,\d{1,2}$/.test(clean);
  const english = lang === "en" && /^[1-9]\d{0,2}(?:,\d{3})+\.\d{1,2}$/.test(clean);
  const dec = grouped ? clean.replaceAll(".", "") : english ? clean.replaceAll(",", "") : clean;
  if (!/^(?:\d+(?:[,.]\d{1,2})?|[,.]\d{1,2})$/.test(dec)) return null;
  const [whole, fraction = ""] = dec.split(/[,.]/);
  const result = Number(whole) * 100 + Number(fraction.padEnd(2,"0"));
  return Number.isSafeInteger(result) && result <= 9999999999 ? result : null;
}

const scale = 10000;
function ceilRate(cents: number, rate: number) {
  const numerator = BigInt(cents) * BigInt(scale);
  return Number((numerator + BigInt(rate - 1)) / BigInt(rate));
}
function roundedProduct(cents: number, rate: number) {
  return Number((BigInt(cents) * BigInt(rate) + BigInt(scale/2)) / BigInt(scale));
}

export function calculate(mode: Mode, raw: Values, lang: Lang = "de") {
  const en = lang === "en";
  const sales = mode === "verkaufspreis";
  const required: Field[] = sales ? ["cost","target"] : ["cost","price"];
  const fields: Field[] = [...required,"fixed","fee",...(sales ? ["discount" as const,"vat" as const] : [])];
  const values = {cost:0, fixed:0, price:0, target:0, fee:0, discount:0, vat:0};
  const errors: Partial<Record<Field,string>> = {};
  for (const name of fields) {
    if (!raw[name].trim()) continue;
    const value = parseNumber(raw[name], lang);
    const percent = ["target","discount","fee","vat"].includes(name);
    if (value === null || (percent && value >= scale)) {
      errors[name] = percent ? (en ? "Enter a percentage from 0 to 99.99%." : "Bitte 0 bis 99,99 % eingeben.") : (en ? "Enter a value between €0 and €99,999,999.99 with up to two decimal places." : "0 bis 99.999.999,99 € eingeben, mit maximal zwei Nachkommastellen.");
    } else if (name === "price" && !value) {
      errors.price = en ? "Enter a selling price above €0." : "Der Verkaufspreis muss größer als 0 € sein.";
    } else values[name] = value;
  }
  const {cost, fixed, fee, discount, target, vat} = values;
  if (fee + target >= scale) errors.target = en ? "The target margin and fee must add up to less than 100%." : "Zielmarge und Gebühr müssen zusammen unter 100 % liegen.";
  const base = cost + fixed;
  if (sales && raw.cost.trim() && !errors.cost && !errors.fixed && !base)
    errors.cost = en ? "At least one cost must be greater than €0." : "Mindestens ein Kostenbetrag muss größer als 0 € sein.";
  if (Object.keys(errors).length || required.some(name => !raw[name].trim())) return {errors, result:null};

  // Round each price threshold UP. Even the discounted list price must
  // cover the minimum net price, including fractions of a cent in fees.
  const price = sales ? ceilRate(base, scale - fee - target) : values.price;
  const list = ceilRate(price, scale - discount);
  if (list > 99999999999999) {
    errors.discount = en ? "The list price is too high. Check your costs and percentages." : "Der Listenpreis ist zu hoch. Bitte prüfen Sie Kosten und Prozentsätze.";
    return {errors, result:null};
  }
  const revenue = price - cost;
  const contributionUnits = BigInt(price - base)*BigInt(scale) - BigInt(price)*BigInt(fee);
  // Round the fee to cents once for additive currency amounts in the breakdown.
  const commission = roundedProduct(price, fee);
  return { errors, result: {
    cost, fixed, price, list, target, discount, fee, commission, revenue,
    gross: raw.vat.trim() && sales ? roundedProduct(list, scale + vat) : null,
    margin: revenue / price * 100,
    markup: cost ? revenue / cost * 100 : null,
    contribution: price - base - commission,
    rate: Number(contributionUnits) / scale / price * 100,
    breakEven: ceilRate(base, scale - fee),
  } };
}
