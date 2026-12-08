/* Service worker do app Transferência do Galpão.
   - Guarda a tela do sistema (index) para abrir mesmo sem internet.
   - Nunca guarda chamadas ao Apps Script (dados): isso é feito pelo próprio app. */
const V = 'galpao-2026-12-08-l';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './config.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname.endsWith('script.google.com') || u.hostname.endsWith('googleusercontent.com')) return; // dados: sempre pela rede
  if (r.mode === 'navigate') { // tela: rede primeiro, cópia guardada se estiver sem internet
    e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(ch => ch.put('./index.html', c)); return x; }).catch(() => caches.match('./index.html').then(x => x || caches.match('./'))));
    return;
  }
  // arquivos de apoio (ícones, SheetJS, fontes): usa o guardado e atualiza ao fundo
  e.respondWith(caches.match(r).then(hit => {
    const net = fetch(r).then(x => { if (x && (x.ok || x.type === 'opaque')) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }).catch(() => hit);
    return hit || net;
  }));
});
