import type { Metadata } from "next";
import HomeClient from "@/components/home-client";
import { productsForSeo, productUrl } from "@/lib/product-seo";
import type { SeoProduct } from "@/lib/product-seo";

const siteUrl = "https://smart-finds.smartfinds-official.workers.dev";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Useful Tech, Gadgets & Everyday Product Finds",
  description:
    "Explore useful tech and everyday gadgets at Smart Finds. Compare product details, discover practical ideas and visit retailers for current prices.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Useful Tech, Gadgets & Everyday Product Finds | Smart Finds",
    description:
      "Explore useful tech and everyday gadgets. Discover practical products and compare details at Smart Finds.",
  },
};

export default async function HomePage() {
  let products: SeoProduct[] = [];
  let productError = "";
  try {
    products = await productsForSeo();
  } catch (error) {
    console.error("Smart Finds server-side product catalogue failed:", error);
    productError = "The product collection is temporarily unavailable. Please refresh the page.";
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": siteUrl + "/#organization",
        name: "Smart Finds",
        url: siteUrl,
        description:
          "A curated destination for practical technology, useful gadgets and everyday product discoveries.",
      },
      {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        name: "Smart Finds",
        url: siteUrl,
        publisher: { "@id": siteUrl + "/#organization" },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": siteUrl + "/#product-collection",
        name: "Smart Finds product collection",
        itemListElement: products
          .filter((product) => product.slug && product.name)
          .map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: productUrl(product.slug),
          })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeClient initialProducts={products} initialError={productError} />
    </>
  );
}
