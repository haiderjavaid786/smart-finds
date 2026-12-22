import type { MetadataRoute } from "next";
import { productsForSeo, productUrl, siteUrl } from "@/lib/product-seo";
export const dynamic = "force-dynamic";
export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const paths = ["/","/privacy","/terms","/affiliate-disclosure","/cookies","/payments","/shipping-returns","/contact"];
  const products = await productsForSeo();
  return [...paths.map(path=>({url:siteUrl+path})), ...products.filter(p=>p.slug && p.slug.trim()).map(p=>({url:productUrl(p.slug)}))];
}
