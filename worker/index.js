/**
 * Cloudflare Worker entrypoint for static assets + dynamic absolute Open Graph URLs
 * + explicit HTML security headers.
 *
 * Social crawlers (Facebook Messenger, LinkedIn, X/Twitter, WhatsApp) require
 * full absolute https:// URLs on og:url, og:image, og:image:secure_url, and
 * twitter:image. Using HTMLRewriter avoids hardcoding a single domain, so both
 * *.workers.dev and any future custom domain emit valid absolute preview URLs.
 *
 * Because wrangler.jsonc routes "/" and "/index.html" through run_worker_first,
 * rules in public/_headers are not automatically applied to these responses;
 * apply the matching security and cache headers directly here.
 */

const REWRITE_META_SELECTORS = [
  'meta[property="og:url"]',
  'meta[property="og:image"]',
  'meta[property="og:image:secure_url"]',
  'meta[name="twitter:image"]',
].join(', ');

const HTML_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://cdn.jsdelivr.net https://cdn.simpleicons.org",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join('; ');

function getCanonicalOrigin(url) {
  const isLocalHost =
    url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol === 'http:' && !isLocalHost) {
    return `https://${url.host}`;
  }
  return url.origin;
}

function absolutizeAttribute(element, attrName, origin) {
  const value = element.getAttribute(attrName);
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return;
  }
  element.setAttribute(attrName, `${origin}${value}`);
}

function applyHtmlSecurityHeaders(response, url) {
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Content-Security-Policy', HTML_CSP);
  const isLocalHost =
    url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol === 'https:' && !isLocalHost) {
    headers.set(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains',
    );
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    if (request.method !== 'GET' || response.status !== 200) {
      return response;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return response;
    }

    const url = new URL(request.url);
    const origin = getCanonicalOrigin(url);

    const transformed =
      typeof HTMLRewriter === 'undefined'
        ? response
        : new HTMLRewriter()
            .on(REWRITE_META_SELECTORS, {
              element(el) {
                absolutizeAttribute(el, 'content', origin);
              },
            })
            .on('link[rel="canonical"]', {
              element(el) {
                absolutizeAttribute(el, 'href', origin);
              },
            })
            .transform(response);

    return applyHtmlSecurityHeaders(transformed, url);
  },
};
