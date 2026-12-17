import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  image_url: string | null;
  affiliate_url: string | null;
  featured: number;
};

export async function GET() {
  try {
    const { env } = getCloudflareContext();
    const db = (env as unknown as { DB: { prepare: (sql: string) => { all: <T>() => Promise<{ results: T[] }> } } }).DB;
    const result = await db.prepare(
      `SELECT id, name, slug, category, description, image_url, affiliate_url, featured
       FROM products
       WHERE published = 1
       ORDER BY created_at DESC`
    ).all<ProductRow>();

    return NextResponse.json(
      result.results.map((row) => ({ ...row, featured: Boolean(row.featured) })),
      { headers: { "Cache-Control": "public, max-age=30, s-maxage=60" } }
    );
  } catch (error) {
    console.error("Cloudflare D1 product query failed:", error);
    return NextResponse.json(
      { error: "Product catalogue is temporarily unavailable." },
      { status: 500 }
    );
  }
}
