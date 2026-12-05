// Offline-Speicher: alle Dateien werden beim ersten Besuch gespeichert.
const CACHE='lernheft-93a25ed704';
const FILES=["./", "index.html", "fonts.css", "manifest.webmanifest", "fonts/andika-400-latin-ext.woff2", "fonts/andika-400-latin.woff2", "fonts/andika-700-latin-ext.woff2", "fonts/andika-700-latin.woff2", "fonts/fredoka-500-latin-ext.woff2", "fonts/fredoka-500-latin.woff2", "fonts/fredoka-600-latin-ext.woff2", "fonts/fredoka-600-latin.woff2", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
