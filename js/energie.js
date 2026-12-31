/* Estimation de l'énergie : maintien, déficit léger, surplus léger. */
var Energie = {
  // Dépense au repos, formule de Mifflin-St Jeor (kcal par jour).
  repos: function (sexe, poidsKg, tailleCm, age) {
    return 10 * poidsKg + 6.25 * tailleCm - 5 * age + (sexe === "homme" ? 5 : -161);
  },

  plancher: function (sexe) {
    var p = ReglesSante.energie.planchers;
    return sexe === "femme" ? p.femme : p.homme;
  },

  // Renvoie des fourchettes [bas, haut] arrondies à 50 kcal, ou null si les
  // garde-fous ne permettent pas d'afficher de chiffres.
  estimer: function (p) {
    if (!p.energie) return null;
    var r = ReglesSante.energie;
    var imc = Imc.calculer(p.poidsKg, p.tailleCm);
    var facteur = r.activites.filter(function (a) { return a.id === p.activite; })[0].facteur;
    // Sexe non précisé : la fourchette va du calcul « femme » au calcul « homme ».
    var bas = Energie.repos(p.sexe === "homme" ? "homme" : "femme", p.poidsKg, p.tailleCm, p.age) * facteur;
    var haut = Energie.repos(p.sexe === "femme" ? "femme" : "homme", p.poidsKg, p.tailleCm, p.age) * facteur;

    function fourchette(marge) {
      return [bas * marge[0], haut * marge[1]].map(function (n) { return Math.round(n / 50) * 50; });
    }

    var deficit = null, sansDeficit = null;
    if (imc < Profil.seuilPerte(p.age)) {
      sansDeficit = "poids";
    } else {
      deficit = fourchette(imc < 25 ? r.marges.deficitDoux : r.marges.deficit);
      if (deficit[0] < Energie.plancher(p.sexe)) { deficit = null; sansDeficit = "plancher"; }
    }
    return {
      maintien: fourchette(r.marges.maintien),
      surplus: fourchette(r.marges.surplus),
      deficit: deficit,
      sansDeficit: sansDeficit
    };
  },

  // Fourchette qui correspond à l'objectif choisi.
  repere: function (p, estimation) {
    if (p.objectifs.indexOf("muscle") !== -1) return "surplus";
    if (p.objectifs.indexOf("masse-grasse") !== -1 && estimation.deficit) return "deficit";
    return "maintien";
  },

  ecrire: function (f) {
    return "entre " + f[0].toLocaleString("fr-FR") + " et " + f[1].toLocaleString("fr-FR") + " kcal";
  },

  ecran: function () {
    var el = App.el, p = App.profil, r = ReglesSante.energie;
    var e = Energie.estimer(p);

    function modifier() { Accueil.lancer(App.profil, App.terminer, Energie.ecran); }

    if (!e) {
      return App.montrer([
        App.entete(App.principal),
        el("h1", {}, "L'énergie de ton corps"),
        el("p", {}, r.textes.definition),
        el("p", { class: "conseil" }, r.textes.indisponible),
        App.actions([App.bouton("Revoir mon profil", modifier, "principal")])
      ]);
    }

    var choix = Energie.repere(p, e);
    function carte(id, titre, texte) {
      return el("section", { class: "carte" + (id === choix ? " repere" : "") }, [
        id === choix ? el("p", { class: "etiquette" }, "Selon ton objectif") : null,
        el("h2", {}, titre),
        el("p", { class: "fourchette" }, "En moyenne, " + Energie.ecrire(e[id]) + " par jour"),
        el("p", {}, texte)
      ]);
    }

    App.montrer([
      App.entete(App.principal),
      el("h1", {}, "L'énergie de ton corps"),
      el("p", {}, r.textes.definition),
      carte("maintien", "Maintien", r.textes.maintien),
      e.deficit ? carte("deficit", "Déficit léger", r.textes.deficit) : null,
      carte("surplus", "Surplus léger", r.textes.surplus),
      e.sansDeficit === "plancher" ? el("p", { class: "conseil" }, r.textes.plancher) : null,
      e.sansDeficit === "poids" ? el("p", { class: "conseil" }, ReglesSante.imcSenior.texte) : null,
      el("section", { class: "conseil" }, [el("h2", {}, "Pas besoin d'être parfait"), el("p", {}, r.textes.souplesse)]),
      el("section", { class: "carte" }, [
        el("h2", {}, "Femmes et hommes"),
        el("p", {}, r.textes.sexes),
        p.sexe === "non-precise" ? el("p", {}, r.textes.sansSexe) : null
      ]),
      el("p", { class: "discret" }, r.textes.limites),
      App.actions([App.bouton("Ouvrir le compteur", Journal.ecran, "principal")])
    ]);
  }
};
