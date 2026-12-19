export const packages = [
  {name:"Essential", use:"Campaigns & landing pages", values:[1,1,0]},
  {name:"Signature", use:"Business websites", values:[6,2,1]},
  {name:"Bespoke", use:"Custom digital experiences", values:[12,3,2]},
];
export const motions = ["Subtle", "Expressive", "Cinematic"];
export const controls = [
  {name:"Pages", min:1, max:20},
  {name:"Languages", min:1, max:5},
  {name:"Motion", min:0, max:2},
];

export function projectBrief(code:string|null) {
  if (!code || !/^\d-\d{1,2}-\d-\d$/.test(code)) return "";
  const [tier,...values]=code.split("-").map(Number);
  if (!packages[tier] || controls.some(({min,max},i)=>values[i]<min || values[i]>max)) return "";
  return ["Web design · " + packages[tier].name, ...controls.map(({name},i)=>
    name + ": " + (i===2 ? motions[values[i]] : values[i]))].join("\n");
}
