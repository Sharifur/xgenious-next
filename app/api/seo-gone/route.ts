// Permanent removal for confirmed dead URLs rewritten here from next.config.ts.
// Plain 410, not the HTML 404, so crawlers do not treat the URL as a thin page.

export const dynamic = 'force-static';

const headers = {
  'Content-Type': 'text/plain; charset=utf-8',
  'X-Robots-Tag': 'noindex',
  'Cache-Control': 'public, max-age=86400',
};

export function GET() {
  return new Response('Gone\n', { status: 410, headers });
}

export function HEAD() {
  return new Response(null, { status: 410, headers });
}
