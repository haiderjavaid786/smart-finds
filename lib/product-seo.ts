export const siteUrl = "https://smart-finds.smartfinds-official.workers.dev";
export type SeoProduct = {id:string; name:string; slug:string; category:string; description:string; image_url:string|null; affiliate_url:string|null; price:number|null; currency:string; featured:boolean};
const fields = "id,name,slug,category,description,image_url,affiliate_url,price,currency,featured";
export async function productsForSeo(slug?:string): Promise<SeoProduct[]> {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!base || !key) throw new Error("Missing Supabase configuration");
  const url = new URL("/rest/v1/products", base);
  url.searchParams.set("select", fields);
  url.searchParams.set("published", "eq.true");
  if (slug !== undefined) url.searchParams.set("slug", "eq." + slug);
  const res = await fetch(url, {headers:{apikey:key, Authorization:"Bearer " + key}, cache:"no-store"});
  if (!res.ok) throw new Error("Product catalogue unavailable");
  return await res.json() as SeoProduct[];
}
export function productUrl(slug:string) { return siteUrl + "/products/" + encodeURIComponent(slug); }
export function safeHttp(value:string|null):string|undefined {
  if (!value) return undefined;
  try { const u = new URL(value); return u.protocol === "https:" || u.protocol === "http:" ? u.href : undefined; } catch { return undefined; }
}
