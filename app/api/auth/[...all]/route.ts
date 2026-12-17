import { getCloudflareContext } from "@opennextjs/cloudflare";
import { createAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function handle(request: Request) {
  const { env } = getCloudflareContext();
  const runtime = env as unknown as { DB: unknown; BETTER_AUTH_SECRET: string };
  if (!runtime.BETTER_AUTH_SECRET) {
    return Response.json({ error: "Authentication is not configured." }, { status: 503 });
  }
  const auth = createAuth(runtime, new URL(request.url).origin);
  return auth.handler(request);
}

export { handle as GET, handle as POST };
