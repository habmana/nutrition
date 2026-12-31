/* Outils d'affichage et écrans principaux. */
var App = {
  profil: null,

  // Ta présentation : modifie ces textes librement.
  auteur: {
    signature: "Conçue par un étudiant en médecine",
    titre: "Derrière l'application",
    texte: "Je suis étudiant en médecine et j'ai créé cette application pour rendre la nutrition plus claire, sans jugement. Je ne suis pas encore médecin : elle informe, mais ne remplace pas une consultation."
  },

  // Crée un élément de page. Le texte est toujours inséré comme du texte
  // simple, jamais comme du code : c'est une protection.
  el: function (balise, attributs, contenu) {
    var e = document.createElement(balise);
    Object.keys(attributs || {}).forEach(function (cle) { e.setAttribute(cle, attributs[cle]); });
    [contenu].flat(Infinity).forEach(function (c) {
      if (c !== null && c !== undefined) e.append(c);
    });
    return e;
  },

  bouton: function (texte, action, style) {
    var b = App.el("button", { type: "button", class: style || "" }, texte);
    b.addEventListener("click", function () { action(); });
    return b;
  },

  // Bouton retour et, pendant l'accueil, avancement sur 4 étapes.
  entete: function (action, etape) {
    var b = App.bouton(Icones.creer("retour"), action, "retour");
    b.setAttribute("aria-label", "Retour");
    var barre = etape && App.el("div", { class: "progression", role: "img", "aria-label": "Étape " + etape + " sur 4" },
      [1, 2, 3, 4].map(function (n) { return App.el("span", { class: n <= etape ? "faite" : "" }); }));
    return App.el("div", { class: "entete" }, [b, barre || null]);
  },

  pastille: function (nom) {
    var i = Icones.creer(nom);
    i.classList.add("pastille", "t-" + nom);
    return i;
  },

  rangee: function (icone, texte, action, detail) {
    return App.bouton([
      App.pastille(icone),
      App.el("span", {}, [texte, detail ? App.el("small", {}, detail) : null]),
      Icones.creer("suite")
    ], action, "rangee");
  },

  appliquerTexte: function (profil) {
    document.documentElement.classList.toggle("grand-texte", Profil.veutGrandTexte(profil));
  },

  // Interrupteur « Texte plus grand », disponible à tout âge.
  interrupteurTexte: function () {
    var c = App.el("input", { type: "checkbox", id: "grand-texte" });
    c.checked = Profil.veutGrandTexte(App.profil);
    c.addEventListener("change", function () {
      App.profil.grandTexte = c.checked;
      Profil.enregistrer(App.profil);
      App.appliquerTexte(App.profil);
    });
    return App.el("label", { class: "choix" }, [App.pastille("texte"), App.el("span", { class: "texte" }, "Texte plus grand"), c]);
  },

  actions: function (boutons) { return App.el("div", { class: "actions" }, boutons); },

  montrer: function (contenu, ambiance) {
    document.body.className = ambiance || "";
    var ecran = document.getElementById("ecran");
    ecran.replaceChildren.apply(ecran, contenu.flat(Infinity).filter(Boolean));
    window.scrollTo(0, 0);
    // Accorde la barre du haut du téléphone avec l'écran affiché.
    var sombre = ambiance === "ouverture" || ecran.querySelector(".bandeau");
    document.querySelector('meta[name="theme-color"]').content =
      sombre ? "#2a1033" : getComputedStyle(document.body).backgroundColor;
    // Place la lecture d'écran (VoiceOver) sur le titre du nouvel écran.
    var titre = ecran.querySelector("h1");
    titre.tabIndex = -1;
    titre.focus({ preventScroll: true });
  },

  // Aide affichée seulement sur iPhone ou iPad, tant que l'application n'est pas installée.
  aideInstallation: function () {
    if (navigator.standalone !== false) return null;
    return App.el("section", { class: "conseil installation" }, [
      App.el("h2", {}, "Installe-la d'abord sur ton iPhone"),
      App.el("p", {}, "Dans Safari, touche Partager (parfois rangé derrière « … »), puis « Sur l'écran d'accueil ». Ouvre ensuite l'application avec sa nouvelle icône : un profil rempli ici n'y serait pas repris.")
    ]);
  },

  demarrer: function () {
    // Mode hors ligne : possible en ligne (https) ou en test, pas par double-clic.
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
    App.profil = Profil.lire();
    if (App.profil) App.principal(); else App.premierLancement();
  },

  premierLancement: function () { App.appliquerTexte(null); Accueil.lancer(null, App.terminer); },

  terminer: function (profil) {
    App.profil = Profil.nettoyer(profil);
    var ok = Profil.enregistrer(App.profil);
    App.principal(ok ? null : "Ton navigateur bloque l'enregistrement : ton profil sera oublié à la fermeture. C'est parfois le cas en navigation privée.");
  },

  principal: function (message) {
    var el = App.el, p = App.profil;
    App.appliquerTexte(p);
    var choisis = ReglesSante.objectifs.filter(function (o) { return p.objectifs.indexOf(o.id) !== -1; });
    var infos = [];
    if (p.sexe === "femme" || p.sexe === "homme") infos.push(p.sexe === "femme" ? "Femme" : "Homme");
    if (p.age !== null) infos.push(p.age + " ans");
    if (p.poidsKg !== null) {
      infos.push(String(p.tailleCm).replace(".", ",") + " cm");
      infos.push(String(p.poidsKg).replace(".", ",") + " kg");
    }

    App.montrer([
      el("header", { class: "bandeau" }, [
        el("h1", {}, "Bonjour !"),
        choisis.length
          ? [el("h2", {}, "Tes objectifs"), el("ul", { class: "jetons" }, choisis.map(function (o) {
              return el("li", { class: "t-" + o.id }, [Icones.creer(o.id), o.nom]);
            }))]
          : el("p", {}, "Aucun objectif choisi pour l'instant.")
      ]),
      message ? el("p", { class: "conseil", role: "status" }, message) : null,
      App.aideInstallation(),
      App.rangee("fibres", "Comprendre les nutriments", Comprendre.liste, "Utilité, manque et excès, en mots simples."),
      App.rangee("energie", "Mon énergie", Energie.ecran, "Maintien, déficit et surplus, expliqués."),
      p.energie ? App.rangee("compteur", "Mon compteur", Journal.ecran, "Noter tes calories, si tu en as envie.") : null,
      el("section", { class: "carte bientot" }, [
        App.pastille("scan"),
        el("div", {}, [el("h2", {}, "Scanner un produit"), el("p", { class: "discret" }, "Bientôt : l'utilité de chaque nutriment, directement sur le produit.")])
      ]),
      p.poidsKg !== null ? App.rangee("corps", "Comprendre mon corps", App.corps) : null,
      el("section", { class: "carte" }, [
        el("h2", {}, "Ton profil"),
        infos.length
          ? el("p", { class: "discret" }, infos.join(", "))
          : el("p", { class: "discret" }, "Tu n'as indiqué aucune mesure.")
      ]),
      App.interrupteurTexte(),
      el("section", { class: "carte auteur" }, [
        el("div", { class: "ligne" }, [App.pastille("stethoscope"), el("h2", {}, App.auteur.titre)]),
        el("p", {}, App.auteur.texte)
      ]),
      App.actions([
        App.bouton("Modifier mon profil et mes objectifs", function () {
          Accueil.lancer(App.profil, App.terminer, App.principal);
        }, "principal"),
        App.bouton("Sources et limites", App.sources),
        App.bouton("Effacer mes données", App.confirmerEffacement, "lien")
      ])
    ]);
  },

  corps: function () {
    App.montrer([App.entete(App.principal)].concat(
      Accueil.blocCorps(Imc.calculer(App.profil.poidsKg, App.profil.tailleCm), App.profil.age, App.profil.sexe)
    ));
  },

  confirmerEffacement: function () {
    App.montrer([
      App.el("h1", {}, "Effacer tes données ?"),
      App.el("p", {}, "Ton profil, tes objectifs et ton compteur seront supprimés de cet appareil. Il ne sera pas possible de les récupérer."),
      App.actions([
        App.bouton("Garder mes données", App.principal, "principal"),
        App.bouton("Tout effacer", function () {
          if (!Profil.effacer() || !Journal.effacer()) {
            return App.principal("L'effacement n'a pas fonctionné. Tu peux effacer les données de ce site dans les réglages du navigateur.");
          }
          App.profil = null;
          App.premierLancement();
        })
      ])
    ]);
  },

  sources: function () {
    var el = App.el;
    var regles = Object.keys(ReglesSante)
      .map(function (cle) { return ReglesSante[cle]; })
      .filter(function (r) { return r.source; });
    App.montrer([
      App.entete(App.principal),
      el("h1", {}, "Sources et limites"),
      el("p", {}, ReglesSante.general.texte),
      regles.map(function (r) {
        return el("section", { class: "carte" }, [
          el("h2", {}, r.titre),
          el("p", { class: "discret" }, r.source),
          r.aVerifier ? el("p", {}, el("strong", {}, "À vérifier")) : null
        ]);
      }),
      FichesMacros.liste.map(function (f) {
        return el("section", { class: "carte" }, [
          el("h2", {}, f.nom),
          el("p", { class: "discret" }, f.source),
          el("p", {}, [el("strong", {}, "À vérifier : "), f.aTrouver])
        ]);
      })
    ]);
  }
};

App.demarrer();
