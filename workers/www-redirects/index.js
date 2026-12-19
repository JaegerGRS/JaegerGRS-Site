// Sends the www address of each site to its main address, keeping the page and any query.
export const TARGETS = {
  'www.svartsecurity.org': 'svartsecurity.org',
  'www.jaethetech.com': 'jaethetech.com',
};

export default {
  fetch(request) {
    const url = new URL(request.url);
    const target = Object.hasOwn(TARGETS, url.hostname) ? TARGETS[url.hostname] : null;
    if (!target) return new Response('Not found', { status: 404 });
    return new Response(null, {
      status: 301,
      headers: { Location: `https://${target}${url.pathname}${url.search}`, 'Cache-Control': 'public, max-age=3600' },
    });
  },
};
