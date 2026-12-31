/*
 * Fonctionnement hors ligne.
 * Avec Internet : on prend la version en ligne, donc les mises à jour arrivent seules.
 * Sans Internet, ou s'il est trop lent : on prend la copie gardée sur le téléphone.
 * Le profil n'est pas ici : il reste dans la mémoire du navigateur.
 */
var CACHE = "nutrition-v2";
var ATTENTE = 3000; // millisecondes avant d'utiliser la copie
var FICHIERS = [
  "./",
  "manifest.webmanifest",
  "css/style.css",
  "regles/regles-sante.js",
  "regles/fiches-macros.js",
  "js/imc.js",
  "js/profil.js",
  "js/icones.js",
  "js/accueil.js",
  "js/comprendre.js",
  "js/energie.js",
  "js/journal.js",
  "js/app.js",
  "icones/icone-180.png",
  "icones/icone-192.png",
  "icones/icone-512.png"
];

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FICHIERS.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (noms) {
    // Ne supprime que nos anciennes copies, pas celles d'un autre de tes sites.
    return Promise.all(noms.filter(function (n) {
      return n.indexOf("nutrition-") === 0 && n !== CACHE;
    }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || r.url.indexOf(self.registration.scope) !== 0) return;

  var enLigne = fetch(r.url, { cache: "no-cache" }).then(function (rep) {
    if (!rep.ok) return rep;
    var copie = rep.clone();
    return caches.open(CACHE)
      .then(function (c) { return c.put(r.url, copie); })
      .then(function () { return rep; }, function () { return rep; });
  });
  e.waitUntil(enLigne.catch(function () {}));

  function copieLocale() {
    return caches.open(CACHE).then(function (c) {
      return c.match(r.url, { ignoreSearch: true }).then(function (trouve) {
        return trouve || (r.mode === "navigate" ? c.match("./") : undefined);
      });
    });
  }

  var tropLent = new Promise(function (ok) { setTimeout(ok, ATTENTE); });
  e.respondWith(
    Promise.race([enLigne, tropLent])
      .catch(function () {})
      .then(function (rep) {
        if (rep) return rep;
        return copieLocale().then(function (copie) { return copie || enLigne; });
      })
  );
});
