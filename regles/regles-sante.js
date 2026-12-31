/*
 * RÈGLES SANTÉ : tous les seuils et messages de santé sont ici.
 * Chaque règle porte sa source et un statut :
 *   aVerifier: true   -> à contrôler dans le document officiel
 *   aVerifier: false  -> contrôlé par toi
 */
var ReglesSante = {
  imc: {
    titre: "Catégories d'IMC de l'adulte",
    source: "OMS, série de rapports techniques n° 894 (obésité : prévention et prise en charge)",
    aVerifier: true,
    // Une catégorie va de « min » inclus jusqu'au « min » de la suivante, exclu.
    categories: [
      { id: "insuffisance", min: 0, nom: "insuffisance pondérale", plage: "moins de 18,5" },
      { id: "normale", min: 18.5, nom: "corpulence normale", plage: "de 18,5 à moins de 25" },
      { id: "surpoids", min: 25, nom: "surpoids", plage: "de 25 à moins de 30" },
      { id: "obesite", min: 30, nom: "obésité", plage: "30 et plus" }
    ]
  },

  limiteImc: {
    titre: "Limites de l'IMC",
    source: "OMS, aide-mémoire « Obésité et surpoids »",
    aVerifier: true,
    texte: "Il ne distingue pas le muscle de la graisse et ne constitue pas un diagnostic."
  },

  composition: {
    titre: "Masse maigre et masse grasse",
    source: "Source officielle à choisir (par exemple Anses ou Inserm)",
    aVerifier: true,
    intro: "Ton poids additionne deux choses :",
    maigre: "Muscles, os, organes et eau. Elle te permet de bouger et compte pour une grande part de l'énergie dépensée au repos.",
    grasse: "Une réserve d'énergie qui protège les organes et participe à la production d'hormones. Il est normal et nécessaire d'en avoir.",
    conclusion: "À poids égal, deux personnes peuvent avoir des corps très différents. Ton poids peut aussi varier d'un jour à l'autre, surtout à cause de l'eau et de la digestion."
  },

  ageMinimum: {
    titre: "Application réservée aux adultes",
    source: "Choix de sécurité de l'application",
    aVerifier: false,
    valeur: 18,
    texte: "Cette version est conçue pour les adultes. Pendant la croissance, les besoins et les repères sont différents. Pour une question sur ton alimentation, tu peux en parler à un parent, à un médecin ou à l'infirmier ou l'infirmière de ton établissement."
  },

  imcBas: {
    titre: "IMC inférieur à 18,5",
    source: "Seuil : OMS, rapport n° 894. Message : choix de sécurité de l'application",
    aVerifier: true,
    seuil: 18.5,
    texte: "Ce repère mérite un échange avec un médecin, qui pourra regarder ta situation dans son ensemble. L'application ne propose pas d'objectif de perte de masse grasse dans ce cas."
  },

  imcSenior: {
    titre: "IMC inférieur à 22 à partir de 70 ans",
    source: "Seuil : HAS, diagnostic de la dénutrition chez la personne de 70 ans et plus (novembre 2021). Message : choix de sécurité de l'application",
    aVerifier: true,
    age: 70,
    seuil: 22,
    texte: "À partir de 70 ans, garder ses muscles et ses réserves est important. L'application ne propose donc pas d'objectif de perte de masse grasse avec ce résultat. Si tu as perdu du poids ou l'appétit récemment, parles-en à ton médecin."
  },

  grossesse: {
    titre: "Grossesse et allaitement",
    source: "Choix de sécurité de l'application ; repères à compléter avec le PNNS",
    aVerifier: true,
    texte: "Pendant la grossesse et l'allaitement, les besoins changent et ces repères de poids ne sont pas adaptés. L'application ne propose pas d'objectif de perte de masse grasse. Un médecin ou une sage-femme pourra te conseiller."
  },

  troubleAlimentaire: {
    titre: "Antécédent de trouble alimentaire",
    source: "Choix de sécurité de l'application ; à relire avec la HAS",
    aVerifier: true,
    texte: "Nous te déconseillons de suivre ton poids ici. Tu peux utiliser l'application sans l'indiquer. Si l'alimentation est un sujet difficile en ce moment, un médecin ou une personne de confiance peut t'accompagner."
  },

  sexes: {
    titre: "Composition du corps des femmes et des hommes",
    source: "Source officielle à choisir (par exemple Anses ou Inserm)",
    aVerifier: true,
    femme: "Chez les femmes, la part de masse grasse est naturellement plus élevée, avec des réserves plus présentes sur les hanches et les cuisses. C'est normal et utile, notamment pour les hormones. Comparer ce niveau à celui d'un homme n'a pas de sens.",
    homme: "Chez les hommes, la part de muscle est en moyenne plus élevée et la part de masse grasse plus basse. Les réserves se placent plus souvent au niveau du ventre. Avoir de la masse grasse reste normal et nécessaire.",
    "non-precise": "En moyenne, les femmes ont naturellement une part de masse grasse plus élevée, et les hommes une part de muscle plus élevée. Les deux sont normaux : un même repère ne convient pas à tout le monde."
  },

  energie: {
    titre: "Estimation de l'énergie et compteur",
    source: "Formule de Mifflin-St Jeor (1990) ; niveaux d'activité proches de ceux de l'EFSA. Marges et planchers : choix prudents de l'application",
    aVerifier: true,
    activites: [
      { id: "faible", facteur: 1.4, nom: "Plutôt assis", detail: "Études ou bureau, peu de marche." },
      { id: "moderee", facteur: 1.6, nom: "Modérément actif", detail: "Marche tous les jours ou un peu de sport." },
      { id: "elevee", facteur: 1.8, nom: "Actif", detail: "Sport plusieurs fois par semaine ou travail debout." },
      { id: "intense", facteur: 2, nom: "Très actif", detail: "Travail physique ou sport intense presque chaque jour." }
    ],
    marges: {
      maintien: [0.95, 1.05],
      deficit: [0.85, 0.90],      // IMC de 25 et plus
      deficitDoux: [0.90, 0.95],  // IMC inférieur à 25
      surplus: [1.05, 1.10]
    },
    // Aucun déficit affiché en dessous (kcal par jour).
    planchers: { femme: 1200, homme: 1500 },
    textes: {
      definition: "Ton corps dépense de l'énergie en permanence, même au repos. Ce que tu manges la remplace.",
      maintien: "Tu manges à peu près ce que tu dépenses : ton poids reste stable sur la durée.",
      deficit: "Tu manges un peu moins que ta dépense : le corps puise dans ses réserves. Léger, il aide à préserver le muscle, avec des protéines et du mouvement.",
      surplus: "Tu manges un peu plus que ta dépense : utile pour construire du muscle si tu t'entraînes, ou pour reprendre des forces.",
      souplesse: "Ces repères se lisent sur la semaine, pas sur un repas. Une fête, une grosse faim ou un jour au-dessus font partie d'une alimentation normale. Il n'y a rien à compenser le lendemain.",
      sexes: "À taille, poids et âge égaux, la formule estime la dépense au repos plus basse d'environ 165 kcal par jour chez une femme, surtout parce que la part de muscle est en moyenne différente. D'autres besoins changent aussi : celui en fer est souvent plus élevé en cas de règles.",
      sansSexe: "Tu n'as pas précisé le sexe pour les calculs : les fourchettes sont donc plus larges.",
      limites: "Ce sont des estimations : ta dépense réelle peut s'en écarter de 10 % ou plus. Elles ne sont pas adaptées à la grossesse, à l'allaitement, ni à certaines maladies ou certains traitements. Dans ces cas, demande un avis médical.",
      indisponible: "Avec ton profil actuel, l'application n'affiche pas de chiffres. Il peut manquer une information, ou ces repères peuvent ne pas être adaptés à ta situation. Un médecin ou un diététicien pourra te conseiller.",
      plancher: "Pour toi, un déficit descendrait trop bas. L'application n'en propose donc pas : bouger davantage et choisir des aliments rassasiants sont de meilleures pistes, avec l'avis d'un professionnel.",
      compteur: "Noter est facultatif, et rien n'oblige à le faire tous les jours. Si compter devient une source de stress, fais une pause et parles-en à quelqu'un.",
      tresBas: "Tes journées notées sont assez basses. Il manque peut-être des repas dans le compteur. Si tu manges vraiment peu depuis plusieurs jours, parles-en à un médecin."
    }
  },

  general: {
    titre: "Rôle de l'application",
    source: "Choix de l'application",
    aVerifier: false,
    texte: "Informations générales sur la nutrition. L'application ne remplace pas un avis médical, en particulier en cas de maladie ou de traitement."
  },

  // « corps: true » : objectif lié au corps, soumis aux garde-fous.
  objectifs: [
    { id: "masse-grasse", corps: true, nom: "Perdre de la masse grasse", detail: "En préservant le muscle, sans régime strict." },
    { id: "muscle", corps: true, nom: "Prendre du muscle", detail: "Avec assez d'énergie et de protéines." },
    { id: "proteines", corps: false, nom: "Plus de protéines", detail: "Repérer les aliments qui en apportent." },
    { id: "sucre", corps: false, nom: "Moins de sucre", detail: "Comparer les produits entre eux." },
    { id: "sel", corps: false, nom: "Moins de sel", detail: "Repérer les produits les moins salés." }
  ]
};
