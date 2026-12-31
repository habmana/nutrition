/* Icônes et illustration, dessinées dans le code : aucune image à télécharger. */
var Icones = {
  traits: {
    stethoscope: '<path d="M5 3v5a5 5 0 0 0 10 0V3M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/><path d="M3.5 3H6M14 3h2.500"/>',
    cadenas: '<rect x="5" y="11" width="14" height="9" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    "masse-grasse": '<path d="M12 3c3.500 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2.500-7 6-11Z"/><path d="M9.500 14.500A2.500 2.500 0 0 0 12 17"/>',
    muscle: '<path d="M3 9v6M6 6.500v11M18 6.500v11M21 9v6M6 12h12"/>',
    proteines: '<path d="M12 3c3.500 0 6.500 5.500 6.500 10a6.500 6.500 0 0 1-13 0C5.500 8.500 8.500 3 12 3Z"/><circle cx="12" cy="13.500" r="2.500"/>',
    energie: '<path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z"/>',
    compteur: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    glucides: '<path d="M12 21V8M12 8c-2-1.500-2-3.500 0-5 2 1.500 2 3.500 0 5ZM12 13c-3 0-4.500-1.500-4.500-4 3 0 4.500 1.500 4.500 4ZM12 13c3 0 4.500-1.500 4.500-4-3 0-4.500 1.500-4.500 4ZM12 18c-3 0-4.500-1.500-4.500-4 3 0 4.500 1.500 4.500 4ZM12 18c3 0 4.500-1.500 4.500-4-3 0-4.500 1.500-4.500 4Z"/>',
    beurre: '<path d="M3 17h18M5 17v-5l4-4h10v9M5 12h10v5M15 12l4-4"/>',
    fibres: '<path d="M5 19C5 9 10 4 20 4c0 10-5 15-13 13M5 20c1-5 4-8 9-10"/>',
    texte: '<path d="M3 18 8 6l5 12M4.700 14h6.600M15 18l3-7.500 3 7.500M16 15.500h4"/>',
    sucre: '<path d="m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9"/>',
    sel: '<path d="M8 8h8l1.500 10.500A2 2 0 0 1 15.500 21h-7a2 2 0 0 1-2-2.500L8 8ZM8 8a4 4 0 0 1 8 0M11 5.800h.01M13.200 5.800h.01"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 9v6M12 9v6M16 9v6"/>',
    corps: '<circle cx="12" cy="5" r="2.500"/><path d="M5 10.500c4.500 1.300 9.500 1.300 14 0M9.500 11.500 9 21M14.500 11.500 15 21M9.500 15.500h5"/>',
    retour: '<path d="m14.500 5-7 7 7 7"/>',
    suite: '<path d="m9.500 5 7 7-7 7"/>'
  },

  // Icône décorative : les lecteurs d'écran l'ignorent, le texte à côté suffit.
  creer: function (nom) {
    var boite = document.createElement("span");
    boite.className = "icone";
    boite.setAttribute("aria-hidden", "true");
    boite.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + Icones.traits[nom] + "</svg>";
    return boite;
  },

  illustration: function () {
    var quartiers = "";
    for (var i = 0; i < 8; i++) {
      quartiers += '<path transform="rotate(' + i * 45 + ')" d="M0-12 19-58A61 61 0 0 0-19-58Z" fill="#ff8b2b" stroke="#ff8b2b" stroke-width="5" stroke-linejoin="round"/>';
    }
    function myrtille(x, y, r) {
      return '<g transform="translate(' + x + " " + y + ')"><circle r="' + r + '" fill="#8f9bff"/><path d="M0-8 2.500-2.500 8 0 2.500 2.500 0 8-2.500 2.500-8 0-2.500-2.500Z" fill="#4b4fc4"/></g>';
    }
    var boite = document.createElement("div");
    boite.className = "illustration";
    boite.setAttribute("aria-hidden", "true");
    boite.innerHTML = '<svg viewBox="0 0 375 270" preserveAspectRatio="xMidYMid slice">' +
      '<g transform="translate(296 84) rotate(12)"><circle r="92" fill="#ff8b2b"/><circle r="80" fill="#fff0d2"/>' + quartiers + "</g>" +
      '<g transform="translate(116 142) rotate(-24)">' +
        '<path d="M0-104C34-104 43-60 58-16 78 40 50 92 0 92S-78 40-58-16C-43-60-34-104 0-104Z" fill="#4f8a3c"/>' +
        '<path d="M0-90C25-90 34-52 47-12 63 34 41 79 0 79S-63 34-47-12C-34-52-25-90 0-90Z" fill="#d4f25a"/>' +
        '<circle cy="28" r="31" fill="#8a4b2d"/><path d="M-17 20A19 19 0 0 1-3 9" fill="none" stroke="#c98a63" stroke-width="5" stroke-linecap="round"/></g>' +
      '<g transform="translate(268 222) rotate(-14)"><path d="M-82-4C-46 34 46 34 82-4 46-26-46-26-82-4Z" fill="#4f8a3c"/>' +
        '<circle cx="-40" r="14" fill="#a6dc63"/><circle cx="-13" cy="2" r="16" fill="#a6dc63"/><circle cx="17" cy="2" r="16" fill="#a6dc63"/><circle cx="44" r="13" fill="#a6dc63"/></g>' +
      myrtille(28, 60, 21) + myrtille(20, 232, 25) + myrtille(180, 34, 17) + "</svg>";
    return boite;
  }
};
