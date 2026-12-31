/* Volet « Comprendre » : la liste des nutriments et leur fiche. */
var Comprendre = {
  liste: function () {
    var el = App.el;
    App.montrer([
      App.entete(App.principal),
      el("h1", {}, "À quoi sert ce que tu manges ?"),
      el("p", {}, "Touche un nutriment pour voir son utilité, et ce que peut provoquer un manque ou un excès."),
      el("div", { class: "liste" }, FichesMacros.liste.map(function (f) {
        return App.rangee(f.icone, f.nom, function () { Comprendre.fiche(f.id, Comprendre.liste); }, f.enBref);
      })),
      el("p", { class: "conseil" }, FichesMacros.introduction)
    ]);
  },

  // precedent : écran où revient le bouton retour (la liste, ou plus tard un produit scanné).
  fiche: function (id, precedent) {
    var el = App.el, liste = FichesMacros.liste;
    var rang = liste.findIndex(function (f) { return f.id === id; });
    var f = liste[rang], suivante = liste[rang + 1];
    var senior = App.profil.age !== null && App.profil.age >= FichesMacros.ageSenior;

    function bloc(titre, texte, style) {
      return el("section", { class: "carte " + (style || "") }, [el("h2", {}, titre), el("p", {}, texte)]);
    }

    App.montrer([
      App.entete(precedent),
      el("div", { class: "titre-fiche" }, [App.pastille(f.icone), el("h1", {}, f.nom)]),
      bloc("À quoi ça sert", f.utilite, "fiche-utilite"),
      bloc("S'il en manque", f.manque),
      bloc("S'il y en a trop", f.exces),
      bloc("Où en trouver", f.ou),
      senior && f.senior ? bloc("Après " + FichesMacros.ageSenior + " ans", f.senior, "fiche-senior") : null,
      el("p", { class: "discret" }, FichesMacros.prudence),
      el("p", { class: "discret" }, "Source : " + f.source + ". À confirmer : " + f.aTrouver + "."),
      App.actions([
        suivante && precedent === Comprendre.liste
          ? App.bouton("Suivant : " + suivante.nom.toLowerCase(), function () { Comprendre.fiche(suivante.id, precedent); }, "principal")
          : App.bouton("Retour", precedent, "principal")
      ])
    ]);
  }
};
