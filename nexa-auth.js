// Shared API helper: API base + credentials + CSRF.
window.nexaCsrf = window.nexaCsrf || '';
function nexaApiBase() { return (window.NEXA_API_BASE || '').replace(/\/$/, ''); }
function nexaApiPath(path) { return /^https?:\/\//.test(path) ? path : (nexaApiBase() + path); }
async function nexaRefreshCsrf() {
  try {
    const r = await fetch(nexaApiPath('/api/csrf'), { credentials: 'include' });
    const d = await r.json();
    window.nexaCsrf = d.token || '';
  } catch (e) { window.nexaCsrf = ''; }
  return window.nexaCsrf;
}
async function nexaApi(path, opts = {}) {
  const method = (opts.method || 'GET').toUpperCase();
  const headers = Object.assign({}, opts.headers || {});
  if (opts.body && !headers['Content-Type'] && !headers['content-type']) headers['Content-Type'] = 'application/json';
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    await nexaRefreshCsrf();
    headers['X-CSRF-Token'] = window.nexaCsrf;
  }
  return fetch(nexaApiPath(path), Object.assign({}, opts, { method, credentials: 'include', headers }));
}
window.nexaApi = nexaApi;
window.nexaRefreshCsrf = nexaRefreshCsrf;
window.nexaApiBase = nexaApiBase;
