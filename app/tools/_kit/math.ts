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
// Accept decimal points, but require a comma for grouped German amounts.
export function parseNumber(value: string) {
  const clean = value.trim();
  const grouped = /^[1-9]\d{0,2}(?:\.\d{3})+,\d{1,2}$/.test(clean);
  const dec = grouped ? clean.replaceAll(".", "") : clean;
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

export function calculate(mode: Mode, raw: Values) {
  const sales = mode === "verkaufspreis";
  const required: Field[] = sales ? ["cost","target"] : ["cost","price"];
  const fields: Field[] = [...required,"fixed","fee",...(sales ? ["discount" as const,"vat" as const] : [])];
  const values = {cost:0, fixed:0, price:0, target:0, fee:0, discount:0, vat:0};
  const errors: Partial<Record<Field,string>> = {};
  for (const name of fields) {
    if (!raw[name].trim()) continue;
    const value = parseNumber(raw[name]);
    const percent = ["target","discount","fee","vat"].includes(name);
    if (value === null || (percent && value >= scale)) {
      errors[name] = percent ? "Bitte 0 bis 99,99 % eingeben." : "0 bis 99.999.999,99 € eingeben, mit maximal zwei Nachkommastellen.";
    } else if (name === "price" && !value) {
      errors.price = "Der Verkaufspreis muss größer als 0 € sein.";
    } else values[name] = value;
  }
  const {cost, fixed, fee, discount, target, vat} = values;
  if (fee + target >= scale) errors.target = "Zielmarge und Gebühr müssen zusammen unter 100 % liegen.";
  const base = cost + fixed;
  if (sales && raw.cost.trim() && !errors.cost && !errors.fixed && !base)
    errors.cost = "Mindestens ein Kostenbetrag muss größer als 0 € sein.";
  if (Object.keys(errors).length || required.some(name => !raw[name].trim())) return {errors, result:null};

  // Round each price threshold UP. Even the discounted list price must
  // cover the minimum net price, including fractions of a cent in fees.
  const price = sales ? ceilRate(base, scale - fee - target) : values.price;
  const list = ceilRate(price, scale - discount);
  if (list > 99999999999999) {
    errors.discount = "Der Listenpreis ist zu hoch. Bitte prüfen Sie Kosten und Prozentsätze.";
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
