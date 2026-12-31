/*
 * Compteur de calories, facultatif. Tout reste sur l'appareil.
 * Volontairement : pas de « calories restantes », pas de rouge, pas d'alerte de dépassement.
 */
var Journal = {
  CLE: "nutrition.journal",
  JOURS_GARDES: 30,

  // Date locale « 2026-12-31 », décalée de n jours en arrière.
  jour: function (n, maintenant) {
    var d = maintenant ? new Date(maintenant) : new Date();
    d.setDate(d.getDate() - (n || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  },

  nettoyer: function (j, maintenant) {
    var propre = {}, limite = Journal.jour(Journal.JOURS_GARDES, maintenant);
    if (!j || typeof j !== "object") return propre;
    Object.keys(j).forEach(function (date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date <= limite || !Array.isArray(j[date])) return;
      var lignes = j[date].filter(function (l) {
        return l && typeof l.nom === "string" && typeof l.kcal === "number" && l.kcal >= 0 && l.kcal <= 5000;
      }).map(function (l) { return { nom: l.nom.slice(0, 60), kcal: Math.round(l.kcal) }; });
      if (lignes.length) propre[date] = lignes;
    });
    return propre;
  },

  lire: function (memoire) {
    try {
      return Journal.nettoyer(JSON.parse((memoire || localStorage).getItem(Journal.CLE)));
    } catch (e) {
      return {};
    }
  },

  enregistrer: function (j, memoire) {
    try {
      (memoire || localStorage).setItem(Journal.CLE, JSON.stringify(Journal.nettoyer(j)));
      return true;
    } catch (e) {
      return false;
    }
  },

  effacer: function (memoire) {
    try {
      (memoire || localStorage).removeItem(Journal.CLE);
      return true;
    } catch (e) {
      return false;
    }
  },

  total: function (lignes) {
    return (lignes || []).reduce(function (s, l) { return s + l.kcal; }, 0);
  },

  // Moyenne des jours notés parmi les 7 derniers, sans aujourd'hui (journée en cours).
  semaine: function (j, maintenant) {
    var totaux = [];
    for (var n = 1; n <= 7; n++) {
      var lignes = j[Journal.jour(n, maintenant)];
      if (lignes) totaux.push(Journal.total(lignes));
    }
    return {
      jours: totaux.length,
      moyenne: totaux.length ? Math.round(totaux.reduce(function (a, b) { return a + b; }, 0) / totaux.length) : null
    };
  },

  // Plusieurs journées très basses : on invite à en parler, sans jugement.
  tresBas: function (semaine, sexe) {
    return semaine.jours >= 3 && semaine.moyenne < Energie.plancher(sexe);
  },

  ecran: function (message) {
    var el = App.el, p = App.profil, r = ReglesSante.energie;
    var e = Energie.estimer(p);
    if (!e) return Energie.ecran();

    var j = Journal.lire(), aujourdhui = Journal.jour(), lignes = j[aujourdhui] || [];
    var s = Journal.semaine(j);

    App.montrer([
      App.entete(App.principal),
      el("h1", {}, "Mon compteur"),
      message ? el("p", { class: "conseil", role: "status" }, message) : null,
      el("section", { class: "carte repere" }, [
        el("h2", {}, "Aujourd'hui"),
        el("p", { class: "fourchette" }, lignes.length
          ? Journal.total(lignes).toLocaleString("fr-FR") + " kcal notées"
          : "Rien de noté pour l'instant"),
        el("p", {}, "Ton repère : en moyenne, " + Energie.ecrire(e[Energie.repere(p, e)]) + " par jour, sur la semaine.")
      ]),
      lignes.length ? el("ul", { class: "journal" }, lignes.map(function (l, i) {
        var b = App.bouton("Retirer", function () {
          lignes.splice(i, 1);
          j[aujourdhui] = lignes;
          Journal.enregistrer(j);
          Journal.ecran();
        }, "lien");
        b.setAttribute("aria-label", "Retirer " + l.nom);
        return el("li", {}, [el("span", {}, [l.nom, el("small", {}, l.kcal.toLocaleString("fr-FR") + " kcal")]), b]);
      })) : null,
      s.jours ? el("section", { class: "carte" }, [
        el("h2", {}, "Ces 7 derniers jours"),
        el("p", {}, "En moyenne " + s.moyenne.toLocaleString("fr-FR") + " kcal par jour, sur " +
          s.jours + (s.jours > 1 ? " jours notés." : " jour noté."))
      ]) : null,
      Journal.tresBas(s, p.sexe) ? el("p", { class: "conseil" }, r.textes.tresBas) : null,
      el("p", { class: "discret" }, r.textes.compteur),
      App.actions([App.bouton("Ajouter un aliment", Journal.formulaire, "principal")])
    ]);
  },

  formulaire: function () {
    var el = App.el, mode = "etiquette";

    function champ(id, texte, unite, clavier) {
      return el("label", { class: "champ", for: id }, [texte, el("span", { class: "saisie" }, [
        el("input", { type: "text", id: id, inputmode: clavier, autocomplete: "off", maxlength: "60", "aria-describedby": "erreur" }),
        unite ? el("span", {}, unite) : null
      ])]);
    }
    var pour100 = champ("pour100", "Calories pour 100 g, lues sur l'étiquette", "kcal", "decimal");
    var quantite = champ("quantite", "Quantité mangée", "g", "decimal");
    var total = champ("total", "Calories de ta portion", "kcal", "decimal");

    function afficher() {
      pour100.hidden = quantite.hidden = mode !== "etiquette";
      total.hidden = mode === "etiquette";
    }
    function option(valeur, texte) {
      var c = el("input", { type: "radio", name: "mode", value: valeur });
      c.checked = mode === valeur;
      c.addEventListener("change", function () { mode = valeur; afficher(); });
      return el("label", { class: "choix" }, [c, el("span", { class: "texte" }, texte)]);
    }
    function valeur(id, max) {
      var n = Imc.lireNombre(document.getElementById(id).value);
      return n !== null && n <= max ? n : null;
    }
    function erreur(texte, id) {
      document.getElementById("erreur").textContent = texte;
      document.getElementById(id).focus();
    }

    App.montrer([
      App.entete(Journal.ecran),
      el("h1", {}, "Ajouter un aliment"),
      champ("nom", "Aliment ou repas", "", "text"),
      el("div", { class: "liste", role: "group", "aria-label": "Façon de compter" }, [
        option("etiquette", "J'ai l'étiquette"),
        option("total", "Je connais déjà le total")
      ]),
      pour100, quantite, total,
      el("p", { class: "erreur", id: "erreur", role: "alert" }),
      el("p", { class: "discret" }, "Plus tard, la recherche et le scan rempliront ces valeurs pour toi."),
      App.actions([App.bouton("Ajouter", function () {
        var nom = document.getElementById("nom").value.trim();
        if (!nom) return erreur("Donne un nom à l'aliment, par exemple « yaourt nature ».", "nom");
        var kcal;
        if (mode === "etiquette") {
          // 900 kcal pour 100 g : c'est la valeur d'une graisse pure, le maximum possible.
          var c = valeur("pour100", 900);
          if (c === null) return erreur("Vérifie les calories pour 100 g : un nombre entre 0 et 900. Attention à lire les kcal, pas les kJ.", "pour100");
          var q = valeur("quantite", 3000);
          if (q === null) return erreur("Vérifie la quantité : un nombre entre 0 et 3000 g.", "quantite");
          kcal = c * q / 100;
        } else {
          kcal = valeur("total", 5000);
        }
        if (kcal === null || kcal > 5000) return erreur("Vérifie le total : un nombre entre 0 et 5000 kcal.", mode === "etiquette" ? "quantite" : "total");
        var j = Journal.lire(), date = Journal.jour();
        j[date] = (j[date] || []).concat({ nom: nom, kcal: kcal });
        Journal.ecran(Journal.enregistrer(j) ? null : "Ton navigateur bloque l'enregistrement : cet aliment n'a pas été gardé.");
      }, "principal")])
    ]);
    afficher();
  }
};
