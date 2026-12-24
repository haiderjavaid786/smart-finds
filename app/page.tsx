import HomeClient from "@/components/home-client";
import { productsForSeo } from "@/lib/product-seo";
import type { SeoProduct } from "@/lib/product-seo";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: SeoProduct[] = [];
  let productError = "";
  try {
    products = await productsForSeo();
  } catch (error) {
    console.error("Smart Finds server-side product catalogue failed:", error);
    productError = "The product collection is temporarily unavailable. Please refresh the page.";
  }
  return <HomeClient initialProducts={products} initialError={productError} />;
}
