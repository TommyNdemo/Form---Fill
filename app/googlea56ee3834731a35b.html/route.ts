export const dynamic = "force-static";

export function GET() {
  return new Response("google-site-verification: googlea56ee3834731a35b.html\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
