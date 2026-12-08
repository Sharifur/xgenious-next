// Crawlers, link-preview fetchers and headless tools. Used to keep them away from
// the FastSpring checkout script (which rejects their origin with 403 invalid-origin)
// and out of crash-report emails.
//
// This also gates whether checkout loads, so a false match costs a sale: `bot` must
// end a word, and `(?<!cu)` skips real CUBOT phones ("Android 10; CUBOT X30").
const BOT_UA =
  /(?<!cu)bot\b|crawl|spider|slurp|facebookexternalhit|meta-externalagent|meta-webindexer|headless|lighthouse|pagespeed|uripreview|monitor/i;

export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  return !!userAgent && BOT_UA.test(userAgent);
}
