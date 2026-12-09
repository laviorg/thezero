/**
 * Public host. The apex already 308s to www; canonicals, sitemaps and
 * JSON-LD have to use the URL that returns 200 or Google treats the homepage
 * as an alternate and refuses the news sitemap when it only redirects.
 */
export const CANONICAL_ORIGIN = "https://www.thezero.com.br";

export function resolveSiteUrl(raw?: string | null): string {
  const trimmed = raw?.trim() ?? "";
  if (!trimmed) return CANONICAL_ORIGIN;
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return CANONICAL_ORIGIN;
  }
  const host = parsed.hostname.toLowerCase();
  if (host === "thezero.com.br" || host === "www.thezero.com.br") {
    return CANONICAL_ORIGIN;
  }
  return parsed.origin;
}

export const site = {
  name: "The Zero",
  domain: "thezero.com.br",
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "pt_BR",
  language: "pt-BR",
  description:
    "The Zero é o newsroom de tech do Brasil. Ruído zero, dado bruto: IA, computadores, dispositivos, apps e jogos com número, preço em real e fonte.",
  slogan: "Ruído zero, dado bruto",
  bio: "Ruído zero, dado bruto.",
  email: "hello@thezero.com.br",
  social: {
    instagram: "https://www.instagram.com/hello.the.zero/",
    instagramHandle: "@hello.the.zero",
    youtube: "https://www.youtube.com/@TheZero_Media",
    youtubeHandle: "@TheZero_Media",
    threads: "https://www.threads.com/@hello.the.zero",
    threadsHandle: "@hello.the.zero",
    x: "https://x.com/hello_the_zero",
    xHandle: "@hello_the_zero",
    pinterest: "https://br.pinterest.com/thezerobr/",
    pinterestHandle: "@thezerobr",
  },
  storeUrl: "https://loja.thezero.com.br",
  defaultAuthor: "The Zero",
} as const;

export function absoluteUrl(path = "/") {
  const base = site.url.replace(/\/$/, "");
  // `/` is served as the origin with a trailing slash. Other paths stay
  // unsuffixed so their canonicals do not move.
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

