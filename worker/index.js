/**
 * Cloudflare Worker entrypoint for static assets + dynamic absolute Open Graph URLs.
 *
 * Social crawlers (Facebook Messenger, LinkedIn, X/Twitter, WhatsApp) require
 * full absolute https:// URLs on og:url, og:image, og:image:secure_url, and
 * twitter:image. Using HTMLRewriter avoids hardcoding a single domain, so both
 * *.workers.dev and any future custom domain emit valid absolute preview URLs.
 */

const REWRITE_META_SELECTORS = [
  'meta[property="og:url"]',
  'meta[property="og:image"]',
  'meta[property="og:image:secure_url"]',
  'meta[name="twitter:image"]',
].join(', ');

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

    const origin = getCanonicalOrigin(new URL(request.url));

    if (typeof HTMLRewriter === 'undefined') {
      return response;
    }

    return new HTMLRewriter()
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
  },
};
