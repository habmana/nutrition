/*
 * FICHES DES NUTRIMENTS : tous les textes du volet « Comprendre ».
 *
 * enBref   : une phrase, qui servira aussi à côté de chaque valeur après un scan
 * senior   : conseil affiché à partir de 70 ans (facultatif)
 * source   : ce que j'ai pu lire dans un document officiel
 * aTrouver : ce qui n'a pas encore de source officielle lue, à contrôler d'abord
 *
 * OMS = aide-mémoire « Alimentation saine », version du 26 janvier 2026
 * https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet
 */
var FichesMacros = {
  introduction: "Un seul repas ne crée ni manque ni excès. C'est l'habitude, sur plusieurs semaines, qui compte.",
  prudence: "Les effets décrits sont possibles, pas certains, et ont souvent d'autres causes. Si quelque chose t'inquiète, parles-en à un médecin.",
  ageSenior: 70,

  liste: [
    {
      id: "proteines", icone: "proteines", nom: "Les protéines",
      enBref: "Entretiennent les muscles et aident le corps à se réparer.",
      utilite: "Ce sont les matériaux de construction du corps : muscles, peau, hormones, enzymes et défenses.",
      ou: "Œufs, poisson, viande, produits laitiers, lentilles, pois chiches, tofu.",
      manque: "À la longue, les muscles et la force peuvent diminuer, et le corps récupère moins vite.",
      exces: "Un excès important et durable donne plus de travail au corps, surtout aux reins. En cas de maladie des reins, suis l'avis de ton médecin.",
      senior: "Avec l'âge, le muscle s'entretient moins facilement. Prévoir une source de protéines à chaque repas et bouger régulièrement peut aider.",
      source: "OMS : rôle et excès",
      aTrouver: "effets du manque, conseil après 70 ans"
    },
    {
      id: "glucides", icone: "glucides", nom: "Les glucides",
      enBref: "Donnent de l'énergie au cerveau et aux muscles.",
      utilite: "C'est la principale source d'énergie du corps. On y trouve l'amidon (pain, pâtes, riz) et les sucres.",
      ou: "Pain, pâtes, riz, pommes de terre, légumes secs, fruits. De préférence complets.",
      manque: "Une baisse brutale peut donner de la fatigue, de la faim et des difficultés à se concentrer. Le corps s'adapte ensuite en partie.",
      exces: "Quand on mange durablement plus que ses besoins, l'énergie en trop est mise en réserve sous forme de masse grasse.",
      source: "OMS : rôle et aliments à privilégier",
      aTrouver: "effets du manque et de l'excès"
    },
    {
      id: "sucres", icone: "sucre", nom: "Les sucres",
      enBref: "Une énergie rapide, qui rassasie peu.",
      utilite: "Ils font partie des glucides et apportent une énergie vite disponible. Ceux d'un fruit entier arrivent avec des fibres et des vitamines.",
      ou: "Fruits et lait naturellement. Sodas, jus, desserts, biscuits et certaines sauces.",
      manque: "Il n'y a pas besoin de sucres ajoutés : le corps sait tirer son énergie des autres aliments.",
      exces: "Trop de sucres ajoutés favorise les caries et peut contribuer à augmenter la masse grasse. En cas de diabète, suis les conseils de ton équipe soignante.",
      source: "OMS : limiter les sucres libres, dont ceux des jus",
      aTrouver: "caries, absence de besoin"
    },
    {
      id: "lipides", icone: "masse-grasse", nom: "Les lipides (graisses)",
      enBref: "Protègent les cellules et aident à absorber certaines vitamines.",
      utilite: "Ils servent aux cellules, aux hormones et à l'absorption des vitamines A, D, E et K. Certaines graisses, comme les oméga-3, viennent uniquement de l'alimentation.",
      ou: "Huiles de colza, de noix et d'olive, poissons gras, noix, avocat.",
      manque: "La peau peut devenir sèche et le corps absorbe moins bien certaines vitamines.",
      exces: "Ce sont les nutriments les plus riches en énergie. En trop grande quantité, ils peuvent contribuer à augmenter la masse grasse.",
      source: "OMS : rôle, graisses essentielles et excès",
      aTrouver: "vitamines, effets du manque"
    },
    {
      id: "satures", icone: "beurre", nom: "Les graisses saturées",
      enBref: "Une source d'énergie, à équilibrer avec les huiles végétales.",
      utilite: "Elles font partie des lipides et apportent surtout de l'énergie.",
      ou: "Beurre, crème, fromage, charcuterie, viennoiseries, huile de palme et de coco.",
      manque: "Pas de manque à craindre : le corps sait en fabriquer.",
      exces: "Trop souvent, elles peuvent faire monter le « mauvais » cholestérol (LDL). Les remplacer en partie par des huiles végétales est un bon réflexe.",
      source: "OMS : limiter et remplacer par des graisses insaturées",
      aTrouver: "cholestérol, absence de besoin"
    },
    {
      id: "fibres", icone: "fibres", nom: "Les fibres",
      enBref: "Aident le transit et calent plus longtemps.",
      utilite: "Le corps les digère peu. Elles facilitent le transit, nourrissent les bonnes bactéries de l'intestin et prolongent la satiété.",
      ou: "Légumes, fruits, légumes secs, pain et céréales complets, noix.",
      manque: "Le transit peut ralentir, avec de la constipation, et la faim revient plus vite.",
      exces: "Une augmentation trop rapide peut donner des ballonnements. Mieux vaut y aller doucement et boire suffisamment.",
      senior: "Le transit ralentit souvent avec l'âge, et la soif se fait moins sentir. Pense à boire régulièrement dans la journée.",
      source: "OMS : aliments riches en fibres à privilégier",
      aTrouver: "rôle, manque, excès, conseil après 70 ans"
    },
    {
      id: "sel", icone: "sel", nom: "Le sel",
      enBref: "Aide à équilibrer l'eau du corps, en petite quantité.",
      utilite: "Le sodium du sel participe à l'équilibre de l'eau, aux nerfs et aux muscles. Ce n'est pas une macro, mais il est utile de le repérer sur les étiquettes.",
      ou: "Pain, charcuterie, fromage, soupes, plats préparés, chips, sauces.",
      manque: "C'est rare avec une alimentation courante. Certains traitements ou de fortes pertes d'eau peuvent en faire baisser le taux : c'est alors au médecin d'en juger.",
      exces: "Au fil du temps, trop de sel peut faire monter la tension et fatiguer le cœur et les vaisseaux.",
      senior: "Le goût peut baisser avec l'âge, et l'envie de saler augmenter. Herbes, épices et citron relèvent les plats. Demande un avis médical avant d'utiliser un sel de substitution au potassium.",
      source: "OMS : excès, aliments concernés, sels au potassium",
      aTrouver: "rôle, manque, goût et âge"
    }
  ]
};
