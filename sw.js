// Itqan offline cache, v8 (Stage 1 with the 3D look). Network first, so updates show at once; the cache is the backup offline.
var CACHE = 'itqan-s1-v30';
var FILES = ["./", "./index.html", "./style.css", "./style3d.css", "./data.js", "./audio.js", "./sounds.js", "./app.js", "./teacher.html", "./teacher.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./fx3d.js", "./c3img.js", "./lottie_light.min.js", "./lottiepack.js", "./CREDITS.txt", "./look3d.js", "./audiopack/add12.js", "./audiopack/cp1.js", "./audiopack/cp10.js", "./audiopack/cp11.js", "./audiopack/cp12.js", "./audiopack/cp2.js", "./audiopack/cp3.js", "./audiopack/cp4.js", "./audiopack/cp5.js", "./audiopack/cp6.js", "./audiopack/cp7.js", "./audiopack/cp8.js", "./audiopack/cp9.js", "./audiopack/games.js", "./audiopack/grammar.js", "./audiopack/s1-01.js", "./audiopack/s1-02.js", "./audiopack/s1-03.js", "./audiopack/s1-04.js", "./audiopack/s1-05.js", "./audiopack/s1-06.js", "./audiopack/s1-07.js", "./audiopack/s1-08.js", "./audiopack/s1-09.js", "./audiopack/s1-10.js", "./audiopack/s1-11.js", "./audiopack/s1-12.js", "./audiopack/s1-13.js", "./audiopack/s1-14.js", "./audiopack/s1-15.js", "./audiopack/s1-16.js", "./audiopack/s1-17.js", "./audiopack/s1-18.js", "./audiopack/s1-19.js", "./audiopack/s1-20.js", "./audiopack/s1-21.js", "./audiopack/s1-22.js", "./audiopack/s1-23.js", "./audiopack/s1-24.js", "./audiopack/s1-25.js", "./audiopack/s1-26.js", "./audiopack/s1-27.js", "./audiopack/s1-28.js", "./audiopack/s1-29.js", "./audiopack/s1-30.js", "./audiopack/s1-31.js", "./audiopack/s1-32.js", "./audiopack/s1-33.js", "./audiopack/s1-34.js", "./audiopack/s1-35.js", "./audiopack/s1-36.js", "./audiopack/s1-37.js", "./audiopack/s1-38.js", "./audiopack/s1-39.js", "./audiopack/s1-40.js", "./audiopack/s1-41.js", "./audiopack/s1-42.js", "./audiopack/s1-43.js", "./audiopack/s1-44.js", "./audiopack/s1-45.js", "./audiopack/s1-46.js", "./audiopack/s1-47.js", "./audiopack/s1-48.js", "./audiopack/s1-49.js", "./audiopack/s1-50.js", "./audiopack/s1-51.js", "./audiopack/s1-52.js", "./audiopack/s1-53.js", "./audiopack/s1-54.js", "./audiopack/s1-55.js", "./audiopack/s1-56.js", "./audiopack/s1-57.js", "./audiopack/s1-58.js", "./audiopack/s1-59.js", "./audiopack/s1-60.js", "./audiopack/words.js"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).catch(function () {})); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) { var c = r.clone(); caches.open(CACHE).then(function (k) { k.put(e.request, c); }); return r; }).catch(function () { return caches.match(e.request); }));
});

// daily reminder: the page stores the chosen time in a small cache entry; where the phone allows periodic wake-ups for the installed app, remind once a day after that time
self.addEventListener('periodicsync', function (e) {
  if (e.tag !== 'itqan-remind') return;
  e.waitUntil(caches.open('itqan-remind').then(function (c) { return c.match('./__remind'); }).then(function (r) { return r ? r.json() : null; }).then(function (o) {
    if (!o || !o.at) return; var d = new Date(), t = o.at.split(':'), td = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (o.last === td || o.sent === td || d.getHours() * 60 + d.getMinutes() < (+t[0]) * 60 + (+t[1])) return;
    o.sent = td; return caches.open('itqan-remind').then(function (c) { return c.put('./__remind', new Response(JSON.stringify(o))); }).then(function () {
      return self.registration.showNotification('Itqan English', { body: 'هذا وقت دراستك اليوم. درس واحد يحفظ سلسلتك 🔥', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'itqan-daily', lang: 'ar', dir: 'rtl' }); });
  }).catch(function () {}));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (cs) { for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus(); return self.clients.openWindow ? self.clients.openWindow('./') : null; }));
});
