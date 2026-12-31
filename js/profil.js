/*
 * Profil : enregistré uniquement dans la mémoire du navigateur (localStorage).
 * Rien n'est envoyé sur Internet.
 */
var Profil = {
  CLE: "nutrition.profil",

  // Ne garde que les champs prévus. Les réponses sur la grossesse et les
  // troubles alimentaires ne peuvent donc jamais être enregistrées.
  nettoyer: function (p) {
    if (!p || typeof p !== "object") return null;
    var nombre = function (v, min, max) {
      return typeof v === "number" && v >= min && v <= max ? v : null;
    };
    var connus = ReglesSante.objectifs.map(function (o) { return o.id; });
    var taille = nombre(p.tailleCm, 100, 250);
    var poids = nombre(p.poidsKg, 25, 350);
    var complet = taille !== null && poids !== null;
    var age = nombre(p.age, ReglesSante.ageMinimum.valeur, 120);
    // Un ancien objectif de perte est retiré s'il ne respecte plus les garde-fous.
    var parmi = function (v, liste) { return liste.indexOf(v) !== -1 ? v : null; };
    var sexe = parmi(p.sexe, ["femme", "homme", "non-precise"]);
    var activite = parmi(p.activite, ReglesSante.energie.activites.map(function (a) { return a.id; }));
    var perteOk = complet && Imc.calculer(poids, taille) >= Profil.seuilPerte(age);
    return {
      version: 1,
      age: age,
      sexe: sexe,
      activite: activite,
      // Vrai seulement si tous les garde-fous sont levés. Faux ne dit pas pourquoi.
      energie: p.energie === true && complet && age !== null && sexe !== null && activite !== null &&
        Imc.calculer(poids, taille) >= ReglesSante.imcBas.seuil,
      tailleCm: complet ? taille : null,
      poidsKg: complet ? poids : null,
      // true ou false si la personne a choisi, null = automatique selon l'âge
      grandTexte: typeof p.grandTexte === "boolean" ? p.grandTexte : null,
      objectifs: Array.isArray(p.objectifs)
        ? connus.filter(function (id) {
            return p.objectifs.indexOf(id) !== -1 && (id !== "masse-grasse" || perteOk);
          })
        : []
    };
  },

  // IMC à partir duquel la perte de masse grasse peut être proposée.
  seuilPerte: function (age) {
    var senior = ReglesSante.imcSenior;
    return age !== null && age >= senior.age ? senior.seuil : ReglesSante.imcBas.seuil;
  },

  // Texte agrandi d'office à partir de 70 ans, sauf choix contraire.
  veutGrandTexte: function (p) {
    if (!p) return false;
    return p.grandTexte !== null && p.grandTexte !== undefined
      ? p.grandTexte
      : p.age !== null && p.age >= FichesMacros.ageSenior;
  },

  lire: function (memoire) {
    try {
      return Profil.nettoyer(JSON.parse((memoire || localStorage).getItem(Profil.CLE)));
    } catch (e) {
      return null; // mémoire bloquée ou contenu abîmé : on repart de zéro
    }
  },

  // Renvoie false si le navigateur refuse l'enregistrement.
  enregistrer: function (p, memoire) {
    try {
      (memoire || localStorage).setItem(Profil.CLE, JSON.stringify(Profil.nettoyer(p)));
      return true;
    } catch (e) {
      return false;
    }
  },

  effacer: function (memoire) {
    try {
      (memoire || localStorage).removeItem(Profil.CLE);
      return true;
    } catch (e) {
      return false;
    }
  },

  /*
   * GARDE-FOUS : objectifs que l'on peut proposer.
   * reponses = { grossesse, trouble } avec "oui", "non" ou "sans-reponse".
   * - Objectif lié au corps : seulement si les deux réponses sont « non ».
   * - Perte de masse grasse : il faut en plus un IMC connu et d'au moins 18,5,
   *   ou d'au moins 22 à partir de 70 ans.
   */
  objectifsDisponibles: function (reponses, imc, age) {
    var feuVert = reponses.grossesse === "non" && reponses.trouble === "non";
    return ReglesSante.objectifs.filter(function (o) {
      if (!o.corps) return true;
      if (!feuVert) return false;
      return o.id !== "masse-grasse" || (imc !== null && imc >= Profil.seuilPerte(age));
    });
  }
};
