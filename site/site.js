// For every page: copy buttons, the part of the page you are reading, and a menu that is closed on phones. Everything works without this file, too.
for (const box of document.querySelectorAll('.copyable')) {
  const text = box.querySelector('code').textContent, b = document.createElement('button');
  b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy';
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(box.querySelector('code')); b.textContent = document.execCommand('copy') ? 'Copied' : 'Selected'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1800);
  };
  if (!text.includes('\n')) box.classList.add('one');
  box.append(b);
}
// Search in the docs, when a Typesense instance is configured in search-config.js.
const search = window.GOCKER_SEARCH;
const searchBox = document.querySelector('#searchbar');
if (searchBox && search?.host && search?.apiKey && typeof window.docsearch === 'function') {
  const lang = document.documentElement.lang || 'en';
  window.docsearch({
    container: '#searchbar',
    typesenseCollectionName: search.collection || 'gocker_docs',
    typesenseServerConfig: {
      nodes: [{ host: search.host, port: search.port || 443, protocol: search.protocol || 'https' }],
      apiKey: search.apiKey,
    },
    typesenseSearchParameters: {
      filter_by: `language_tag:=${lang}`,
      num_typos: 1,
      per_page: 6,
    },
    ...(search.translations?.[lang] ? { translations: search.translations[lang] } : {}),
  });
} else if (searchBox) {
  searchBox.remove();
}
const menu = document.querySelector('.docs-menu details');
if (menu && matchMedia('(max-width: 800px)').matches) menu.open = false;
const parts = new Map([...document.querySelectorAll('.docs-parts a')].map((a) => [a.hash.slice(1), a]));
if (parts.size) {
  const heads = [...document.querySelectorAll('article h2')];
  const show = () => {
    const now = heads.findLast((h) => h.getBoundingClientRect().top < 140) || heads[0];
    for (const [id, a] of parts) a.classList.toggle('now', id === now.id);
  };
  addEventListener('scroll', show, { passive: true }); show();
}
// The tunnel on the front page becomes three-dimensional when somebody comes near it. Where that does not work, the flat one stays.
const tunnel = document.querySelector('.tunnel');
if (tunnel && window.WebGL2RenderingContext) {
  new IntersectionObserver(([e], me) => {
    if (!e.isIntersecting) return;
    me.disconnect();
    import('./tunnel.js').then((m) => m.mount(tunnel)).catch((e) => console.warn('The tunnel stays flat:', e));
  }, { rootMargin: '700px' }).observe(tunnel);
}
