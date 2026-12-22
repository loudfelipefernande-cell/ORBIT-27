'use strict';

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

function parseLocalUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value.includes('://') ? value : `http://${value}`);
    if (url.protocol !== 'http:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) return null;
    if (!LOOPBACK_HOSTS.has(url.hostname.toLowerCase())) return null;
    return url;
  } catch {
    return null;
  }
}

function isLoopbackHost(host) {
  return Boolean(parseLocalUrl(host));
}

function isSameOriginMutation(req) {
  const hostUrl = parseLocalUrl(req.headers.host);
  const originUrl = parseLocalUrl(req.headers.origin);
  if (!hostUrl || !originUrl || originUrl.origin !== hostUrl.origin) return false;
  const fetchSite = req.headers['sec-fetch-site'];
  return !fetchSite || fetchSite === 'same-origin' || fetchSite === 'none';
}

module.exports = { isLoopbackHost, isSameOriginMutation };
