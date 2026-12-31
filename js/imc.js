/* Lecture des nombres saisis et calcul de l'IMC. */
var Imc = {
  // Accepte « 72,5 » comme « 72.5 ». Renvoie null si ce n'est pas un nombre.
  lireNombre: function (texte) {
    var propre = String(texte).trim().replace(",", ".");
    return /^\d+(\.\d+)?$/.test(propre) ? Number(propre) : null;
  },

  // Taille en cm. « 1,72 » est compris comme 1,72 m, donc 172 cm.
  lireTaille: function (texte) {
    var n = Imc.lireNombre(texte);
    if (n === null) return null;
    var cm = n < 3 ? Math.round(n * 1000) / 10 : n;
    return cm >= 100 && cm <= 250 ? cm : null;
  },

  lirePoids: function (texte) {
    var n = Imc.lireNombre(texte);
    return n !== null && n >= 25 && n <= 350 ? n : null;
  },

  lireAge: function (texte) {
    var n = Imc.lireNombre(texte);
    return n !== null && Number.isInteger(n) && n >= 1 && n <= 120 ? n : null;
  },

  // IMC = poids (kg) / taille (m)²
  calculer: function (poidsKg, tailleCm) {
    var m = tailleCm / 100;
    // Efface les minuscules erreurs de calcul de l'ordinateur (18,499999999 -> 18,5).
    return Math.round((poidsKg / (m * m)) * 1e6) / 1e6;
  },

  categorie: function (imc) {
    return ReglesSante.imc.categories.filter(function (c) { return imc >= c.min; }).pop();
  },

  // Une décimale, sans arrondir vers le haut : 24,96 s'affiche 24,9 et non 25,0,
  // pour que le nombre affiché corresponde toujours à sa catégorie.
  formater: function (imc) {
    return (Math.floor(imc * 10 + 1e-6) / 10).toFixed(1).replace(".", ",");
  }
};
