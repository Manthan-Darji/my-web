// Vercel Edge Middleware: serves the Markdown version of the homepage when
// the request asks for Accept: text/markdown. A vercel.json rewrite cannot
// do this here, because the static file dist/index.html already exists at
// / and files win over rewrites. Middleware runs before the file is served.
export const config = { matcher: ["/"] };

// True when Accept lists text/markdown and does not rule it out with q=0.
function wantsMarkdown(accept) {
  for (const part of accept.toLowerCase().split(",")) {
    const [type, ...params] = part.split(";").map((s) => s.trim());
    if (type !== "text/markdown") continue;
    const q = params.find((p) => p.startsWith("q="));
    return !q || parseFloat(q.slice(2)) > 0;
  }
  return false;
}

export default function middleware(request) {
  if (!wantsMarkdown(request.headers.get("accept") || "")) {
    return new Response(null, { headers: { "x-middleware-next": "1", Vary: "Accept" } });
  }
  return new Response(null, {
    headers: {
      "x-middleware-rewrite": new URL("/manthan.md", request.url).toString(),
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}
