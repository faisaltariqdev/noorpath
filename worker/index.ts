/**
 * Cloudflare Worker entry (Workers + Static Assets).
 *
 * The static site in out/ is served directly by Cloudflare (free, no Worker invocation).
 * Only /api/* requests reach this Worker (see "run_worker_first" in wrangler.jsonc); the handlers
 * are the same ones used as Cloudflare Pages Functions in functions/api/.
 */
import { onRequestPost as leadsPost } from "../functions/api/leads";
import { onRequestGet as nisabGet } from "../functions/api/nisab";
import { onRequestPost as fbEventsPost } from "../functions/api/fb-events";
import { GONE_PATHS } from "../src/data/recoveryRedirects";

const GONE = new Set(GONE_PATHS);

/** Pages removed on purpose: 410 tells search engines to drop them for good. */
function gone(): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page removed | NoorPath Academy</title></head><body style="font-family:system-ui,sans-serif;max-width:640px;margin:15vh auto;padding:0 20px;line-height:1.6"><h1>This page has been removed</h1><p>It is no longer part of NoorPath Academy. See <a href="/online-quran-classes">online Quran classes</a> or go to the <a href="/">home page</a>.</p></body></html>`;
  return new Response(html, {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=3600" },
  });
}

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } } & Record<string, unknown>;

function methodNotAllowed(): Response {
  return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
    status: 405,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const ctx = { request, env: env as never };

    if (GONE.has(path)) return gone();
    if (path === "/api/leads") return request.method === "POST" ? leadsPost(ctx) : methodNotAllowed();
    if (path === "/api/fb-events") return request.method === "POST" ? fbEventsPost(ctx) : methodNotAllowed();
    if (path === "/api/nisab") return request.method === "GET" ? nisabGet(ctx) : methodNotAllowed();

    return env.ASSETS.fetch(request);
  },
};
