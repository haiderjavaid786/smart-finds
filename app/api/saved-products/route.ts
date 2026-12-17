import { getCloudflareContext } from "@opennextjs/cloudflare";
import { createAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

type D1Like = {
  prepare: (sql: string) => {
    bind: (...values: (string | number)[]) => {
      all: <T>() => Promise<{ results: T[] }>;
      first: <T>() => Promise<T | null>;
      run: () => Promise<unknown>;
    };
  };
};

type SavedRow = {
  product_id: string;
  name: string;
  category: string;
  description: string;
  affiliate_url: string | null;
};

async function getRuntime(request: Request) {
  const { env } = getCloudflareContext();
  const runtime = env as unknown as { DB: D1Like; BETTER_AUTH_SECRET: string };
  if (!runtime.BETTER_AUTH_SECRET) throw new Error("Authentication is not configured.");
  const auth = createAuth(runtime, new URL(request.url).origin);
  const session = await auth.api.getSession({ headers: request.headers });
  return { db: runtime.DB, session };
}

export async function GET(request: Request) {
  try {
    const { db, session } = await getRuntime(request);
    if (!session?.user) return Response.json({ error: "Please log in to view saved finds." }, { status: 401 });
    const result = await db.prepare(
      "SELECT sp.product_id, p.name, p.category, p.description, p.affiliate_url FROM saved_products sp JOIN products p ON p.id = sp.product_id WHERE sp.user_id = ? ORDER BY sp.created_at DESC"
    ).bind(session.user.id).all<SavedRow>();
    return Response.json({ email: session.user.email, items: result.results });
  } catch (error) {
    console.error("Saved products lookup failed:", error);
    return Response.json({ error: "Could not load saved finds." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    const { db, session } = await getRuntime(request);
    if (!session?.user) return Response.json({ error: "Please log in to save finds." }, { status: 401 });
    const body = await request.json() as { productId?: string };
    if (typeof body.productId !== "string" || !/^[0-9a-f-]{36}$/i.test(body.productId)) {
      return Response.json({ error: "Invalid product." }, { status: 400 });
    }
    const product = await db.prepare("SELECT id FROM products WHERE id = ? AND published = 1").bind(body.productId).first<{id:string}>();
    if (!product) return Response.json({ error: "This product is not available." }, { status: 404 });
    await db.prepare("INSERT OR IGNORE INTO saved_products (user_id, product_id, created_at) VALUES (?, ?, ?)")
      .bind(session.user.id, body.productId, new Date().toISOString()).run();
    return Response.json({ saved: true });
  } catch (error) {
    console.error("Saving product failed:", error);
    return Response.json({ error: "Could not save this product." }, { status: 503 });
  }
}
