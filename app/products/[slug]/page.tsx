import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productsForSeo, productUrl, safeHttp } from "@/lib/product-seo";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{slug:string}> };
async function getProduct(slug:string) {
  const rows = await productsForSeo(slug);
  const product = rows.find(p => p.slug === slug);
  if (!product) notFound();
  return product;
}
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug} = await params;
  const p = await getProduct(slug);
  const url = productUrl(p.slug);
  const description = (p.description || `Discover ${p.name} at Smart Finds.`).slice(0,160);
  const image = safeHttp(p.image_url);
  return {title:p.name, description, alternates:{canonical:url},
    openGraph:{title:p.name,description,url,type:"website", ...(image ? {images:[image]} : {})},
    twitter:{card:image?"summary_large_image":"summary",title:p.name,description,...(image?{images:[image]}:{})}};
}
export default async function ProductPage({params}:Props) {
  const {slug} = await params;
  const p = await getProduct(slug);
  const image = safeHttp(p.image_url);
  const affiliate = safeHttp(p.affiliate_url);
  const json = {"@context":"https://schema.org","@type":"Product",name:p.name,description:p.description || undefined,category:p.category || undefined,image, url:productUrl(p.slug)};
  return <main style={{maxWidth:900,margin:"auto",padding:"32px 20px"}}>
    <a href="/">← Smart Finds</a>
    <article style={{marginTop:32}}>
      <p>{p.category}</p><h1>{p.name}</h1>
      {image && <img src={image} alt={p.name} style={{maxWidth:"100%",maxHeight:420,objectFit:"contain"}}/>}
      <p>{p.description}</p>
      {p.price != null && <p>Listed price: {p.price} {p.currency || "USD"} (check current price with retailer)</p>}
      {affiliate && <a className="primary" href={affiliate} target="_blank" rel="sponsored noopener noreferrer">Check Price ↗</a>}
      <p>Some links are affiliate links. We may earn a commission at no extra cost to you. <a href="/affiliate-disclosure">Learn more</a>.</p>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(json).replace(/</g,"\\u003c")}}/>
  </main>;
}
