/*
 * Premier lancement, étape par étape.
 * Les réponses sensibles vivent dans la variable « reponses », en mémoire
 * vive seulement : elles disparaissent à la fin du parcours.
 */
var Accueil = {
  // ancien : profil existant (modification) ou null (premier lancement).
  // terminer(profil) : appelé à la fin ; annuler() : retour sans rien changer.
  lancer: function (ancien, terminer, annuler) {
    var el = App.el;
    var brouillon = {
      age: ancien ? ancien.age : null,
      tailleCm: ancien ? ancien.tailleCm : null,
      poidsKg: ancien ? ancien.poidsKg : null,
      grandTexte: ancien ? ancien.grandTexte : null,
      objectifs: ancien ? ancien.objectifs.slice() : []
    };
    var reponses = { grossesse: null, trouble: null };

    function afficherNombre(n) {
      return n === null ? "" : String(n).replace(".", ",");
    }

    function champ(id, texte, unite, valeur, mode) {
      return el("label", { class: "champ", for: id }, [
        texte,
        el("span", { class: "saisie" }, [
          el("input", { type: "text", id: id, value: valeur, inputmode: mode, autocomplete: "off", "aria-describedby": "erreur" }),
          el("span", {}, unite)
        ])
      ]);
    }

    function zoneErreur() {
      return el("p", { class: "erreur", id: "erreur", role: "alert" });
    }

    function erreur(texte, idChamp) {
      document.getElementById("erreur").textContent = texte;
      if (idChamp) document.getElementById(idChamp).focus();
    }

    function bienvenue() {
      App.montrer([
        Icones.illustration(),
        el("p", { class: "signature" }, [Icones.creer("stethoscope"), App.auteur.signature]),
        el("h1", {}, "Mieux manger, sans pression"),
        el("p", {}, "Comprends ce que tu manges, selon ce qui compte pour toi."),
        App.aideInstallation(),
        el("p", { class: "discret ligne" }, [Icones.creer("cadenas"), el("span", {}, "Sans compte ni traçage. Ton profil reste sur cet appareil.")]),
        el("p", { class: "discret" }, ReglesSante.general.texte),
        App.actions([
          App.bouton("Commencer", age, "principal"),
          App.bouton("J'ai 18 ans ou plus, passer l'accueil", function () {
            terminer({ age: null, tailleCm: null, poidsKg: null, objectifs: [] });
          }, "lien")
        ])
      ], "ouverture");
    }

    function age() {
      App.montrer([
        App.entete(ancien ? annuler : bienvenue, 1),
        el("h1", {}, "Quel âge as-tu ?"),
        champ("age", "Ton âge", "ans", afficherNombre(brouillon.age), "numeric"),
        zoneErreur(),
        App.actions([App.bouton("Continuer", function () {
          var n = Imc.lireAge(document.getElementById("age").value);
          if (n === null) return erreur("Indique ton âge en années entières, par exemple 25.", "age");
          if (n < ReglesSante.ageMinimum.valeur) return mineur();
          brouillon.age = n;
          App.appliquerTexte(brouillon); // agrandi dès maintenant à partir de 70 ans
          questions();
        }, "principal")])
      ]);
    }

    function mineur() {
      App.montrer([
        el("h1", {}, ReglesSante.ageMinimum.titre),
        el("p", { class: "conseil" }, ReglesSante.ageMinimum.texte),
        el("p", { class: "discret" }, "L'âge que tu viens d'indiquer n'a pas été enregistré."),
        App.actions([App.bouton("Corriger mon âge", age)])
      ]);
    }

    function question(nom, texte) {
      var options = [["non", "Non"], ["oui", "Oui"], ["sans-reponse", "Je préfère ne pas répondre"]];
      return el("fieldset", {}, [el("legend", {}, texte), el("div", { class: "options" }, options.map(function (o) {
        var saisie = el("input", { type: "radio", name: nom, value: o[0] });
        saisie.checked = reponses[nom] === o[0];
        saisie.addEventListener("change", function () { reponses[nom] = o[0]; });
        return el("label", { class: "choix" }, [saisie, el("span", { class: "texte" }, o[1])]);
      }))]);
    }

    function questions() {
      App.montrer([
        App.entete(age, 2),
        el("h1", {}, "Pour te proposer des repères adaptés"),
        el("p", {}, "Ces réponses servent seulement maintenant. Elles ne sont pas enregistrées, et aucun détail ne t'est demandé."),
        question("grossesse", "Es-tu enceinte, ou allaites-tu ?"),
        question("trouble", "As-tu, ou as-tu déjà eu, un trouble alimentaire ?"),
        zoneErreur(),
        App.actions([App.bouton("Continuer", function () {
          if (!reponses.grossesse || !reponses.trouble) {
            return erreur("Choisis une réponse à chaque question. « Je préfère ne pas répondre » convient aussi.");
          }
          if (reponses.grossesse === "oui" || reponses.trouble === "oui") conseil();
          else mesures();
        }, "principal")])
      ]);
    }

    function sansMesures() {
      brouillon.tailleCm = null;
      brouillon.poidsKg = null;
    }

    function conseil() {
      var textes = [];
      if (reponses.trouble === "oui") textes.push(ReglesSante.troubleAlimentaire.texte);
      if (reponses.grossesse === "oui") textes.push(ReglesSante.grossesse.texte);
      var boutons = [App.bouton("Continuer sans le poids", function () {
        sansMesures();
        objectifs(conseil);
      }, "principal")];
      // Le suivi est déconseillé, pas interdit : le choix reste possible, en retrait.
      if (reponses.grossesse !== "oui") {
        boutons.push(App.bouton("Indiquer quand même ma taille et mon poids", mesures, "lien"));
      }
      App.montrer([
        App.entete(questions, 3),
        el("h1", {}, "On peut se passer du poids"),
        textes.map(function (t) { return el("p", { class: "conseil" }, t); }),
        ancien && ancien.poidsKg !== null
          ? el("p", { class: "discret" }, "Si tu continues sans le poids, la taille et le poids déjà enregistrés seront effacés à la fin.")
          : null,
        App.actions(boutons)
      ]);
    }

    function mesures() {
      App.montrer([
        App.entete(reponses.trouble === "oui" ? conseil : questions, 3),
        el("h1", {}, "Ta taille et ton poids"),
        el("p", {}, "Cette étape est facultative. Une valeur approximative suffit."),
        champ("taille", "Ta taille", "cm", afficherNombre(brouillon.tailleCm), "decimal"),
        champ("poids", "Ton poids", "kg", afficherNombre(brouillon.poidsKg), "decimal"),
        zoneErreur(),
        App.actions([
          App.bouton("Continuer", function () {
            var t = Imc.lireTaille(document.getElementById("taille").value);
            if (t === null) return erreur("Vérifie la taille : un nombre entre 100 et 250 cm, par exemple 172.", "taille");
            var p = Imc.lirePoids(document.getElementById("poids").value);
            if (p === null) return erreur("Vérifie le poids : un nombre entre 25 et 350 kg, par exemple 68,5.", "poids");
            brouillon.tailleCm = t;
            brouillon.poidsKg = p;
            corps();
          }, "principal"),
          App.bouton("Passer cette étape", function () {
            sansMesures();
            objectifs(mesures);
          }, "lien")
        ])
      ]);
    }

    function corps() {
      App.montrer([App.entete(mesures, 3)].concat(
        Accueil.blocCorps(Imc.calculer(brouillon.poidsKg, brouillon.tailleCm), brouillon.age),
        [App.actions([App.bouton("Continuer", function () { objectifs(corps); }, "principal")])]
      ));
    }

    function objectifs(precedent) {
      var imc = brouillon.poidsKg === null ? null : Imc.calculer(brouillon.poidsKg, brouillon.tailleCm);
      var proposes = Profil.objectifsDisponibles(reponses, imc, brouillon.age);
      var cases = {};

      var liste = proposes.map(function (o) {
        var c = el("input", { type: "checkbox", value: o.id });
        c.checked = brouillon.objectifs.indexOf(o.id) !== -1;
        // Avec un IMC inférieur à 25, la perte n'est jamais cochée d'avance.
        if (o.id === "masse-grasse" && imc < 25) c.checked = false;
        cases[o.id] = c;
        return el("label", { class: "choix" }, [App.pastille(o.id), el("span", { class: "texte" }, [o.nom, el("small", {}, o.detail)]), c]);
      });

      // Perdre de la masse grasse et prendre du muscle : une direction à la fois.
      var deuxDirections = cases["masse-grasse"] && cases.muscle;
      if (deuxDirections) {
        [["masse-grasse", "muscle"], ["muscle", "masse-grasse"]].forEach(function (paire) {
          cases[paire[0]].addEventListener("change", function () {
            if (this.checked) cases[paire[1]].checked = false;
          });
        });
      }

      App.montrer([
        App.entete(precedent, 4),
        el("h1", {}, "Qu'est-ce qui compte pour toi ?"),
        el("p", {}, "Choisis un ou plusieurs objectifs, ou aucun. Tu pourras changer d'avis."),
        el("div", { class: "liste", role: "group", "aria-label": "Objectifs" }, liste),
        deuxDirections
          ? el("p", { class: "discret" }, "« Perdre de la masse grasse » et « Prendre du muscle » se choisissent l'un ou l'autre.")
          : null,
        reponses.grossesse === "sans-reponse" || reponses.trouble === "sans-reponse"
          ? el("p", { class: "discret" }, "Sans réponse aux deux questions précédentes, les objectifs liés au corps ne sont pas proposés.")
          : imc === null && reponses.grossesse === "non" && reponses.trouble === "non"
            ? el("p", { class: "discret" }, "L'objectif « Perdre de la masse grasse » demande d'indiquer ta taille et ton poids.")
            : null,
        App.actions([App.bouton("Terminer", function () {
          brouillon.objectifs = proposes
            .filter(function (o) { return cases[o.id].checked; })
            .map(function (o) { return o.id; });
          terminer(brouillon);
        }, "principal")])
      ]);
    }

    if (ancien) age(); else bienvenue();
  },

  // Explication masse maigre / masse grasse, avec l'IMC en retrait.
  blocCorps: function (imc, age) {
    var el = App.el, r = ReglesSante, cat = Imc.categorie(imc);
    return [
      el("h1", {}, "Ton corps ne se résume pas à un nombre"),
      el("p", {}, r.composition.intro),
      el("div", { class: "carte teinte maigre" }, [Icones.creer("muscle"), el("div", {}, [el("h2", {}, "La masse maigre"), el("p", {}, r.composition.maigre)])]),
      el("div", { class: "carte teinte grasse" }, [Icones.creer("masse-grasse"), el("div", {}, [el("h2", {}, "La masse grasse"), el("p", {}, r.composition.grasse)])]),
      el("p", {}, r.composition.conclusion),
      imc < r.imcBas.seuil
        ? el("p", { class: "conseil" }, r.imcBas.texte)
        : imc < Profil.seuilPerte(age) ? el("p", { class: "conseil" }, r.imcSenior.texte) : null,
      el("div", { class: "discret" }, [
        el("p", {}, "À titre informatif, ton IMC est de " + Imc.formater(imc) + ". " + r.limiteImc.texte),
        el("details", {}, [
          el("summary", {}, "En savoir plus"),
          el("p", {}, "IMC = poids (kg) ÷ taille (m)². L'OMS s'en sert comme repère et utilise ces catégories pour les adultes :"),
          el("ul", {}, r.imc.categories.map(function (c) { return el("li", {}, c.plage + " : " + c.nom); })),
          el("p", {}, "Ton résultat se situe dans « " + cat.nom + " ». Ce mot décrit un calcul, pas ta santé ni ta valeur.")
        ])
      ])
    ];
  }
};
