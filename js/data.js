// Données initiales pour le site officiel des Scouts de la Région 1 - Division de Yamoussoukro

const DEFAULT_SCOUT_DATA = {
  stats: {
    districts: 4,
    groups: 28,
    leaders: 156,
    members: 1245
  },
  about: {
    presentation: "La Région 1 de la Division de Yamoussoukro est une subdivision dynamique des Scouts de Côte d'Ivoire. Nous regroupons plusieurs districts et groupes engagés dans l'éducation des jeunes, le développement personnel et le service à la communauté selon les principes fondamentaux du scoutisme initiés par Baden-Powell.",
    history: "Fondée pour structurer et dynamiser le scoutisme dans la capitale politique ivoirienne, la Région 1 s'est développée au fil des décennies en formant des générations de citoyens responsables, de leaders engagés et de serviteurs de la nation. Elle a accueilli de nombreux camps régionaux et joué un rôle clé dans la cohésion sociale locale.",
    mission: "Contribuer à l'éducation des jeunes, par un système de valeurs basé sur la Promesse et la Loi scoute, pour aider à bâtir un monde meilleur où les personnes s'épanouissent pleinement et jouent un rôle constructif dans la société.",
    vision: "Être un mouvement scout de référence, autonome, dynamique, inclusif et reconnu comme un partenaire majeur de l'éducation non formelle des jeunes dans la région de Yamoussoukro.",
    leaderName: "Chef Yao Kouadio Alexis",
    leaderTitle: "Commissaire Régional (Région 1)",
    leaderQuote: "Le scoutisme n'est pas un simple passe-temps, c'est une école de vie. Ici, nous apprenons à diriger en servant, à grandir dans la foi, la discipline et la fraternité. Notre engagement envers la jeunesse de Yamoussoukro est total.",
    leaderPhoto: "img/hero.png" // Utilise l'image générée du chef scout
  },
  values: [
    { title: "Discipline", desc: "Le scout est discipliné, respecte les règles communes et fait preuve de maîtrise de soi en toutes circonstances.", icon: "bi-shield-check" },
    { title: "Service", desc: "Prêt à servir son prochain et sa communauté, le scout accomplit chaque jour sa bonne action.", icon: "bi-heart" },
    { title: "Fraternité", desc: "Le scout est l'ami de tous et le frère de tout autre scout, sans distinction d'origine ou de croyance.", icon: "bi-people" },
    { title: "Foi", desc: "Le scout est fidèle à sa parole, loyal envers son pays, ses parents, ses chefs et ses convictions spirituelles.", icon: "bi-bookmark-star" },
    { title: "Responsabilité", desc: "Le scout assume la responsabilité de ses actes, de son environnement et prend soin du bien commun.", icon: "bi-award" },
    { title: "Engagement", desc: "Le scout s'engage activement pour la paix, l'éducation et la construction d'une société plus juste.", icon: "bi-check-circle" }
  ],
  organization: {
    levels: [
      { name: "Région", desc: "Supervise l'ensemble des districts et groupes de la Région 1.", icon: "bi-globe" },
      { name: "District", desc: "Regroupe plusieurs groupes scouts au sein d'une zone géographique définie.", icon: "bi-map" },
      { name: "Groupe", desc: "Unité locale rattachée à une paroisse, église, temple ou institution scolaire.", icon: "bi-house" },
      { name: "Unités", desc: "Branches d'âge au sein du groupe (Louveteaux, Éclaireurs, Routiers, etc.).", icon: "bi-diagram-3" },
      { name: "Éléments", desc: "Les jeunes membres actifs qui vivent la promesse au quotidien.", icon: "bi-person" }
    ],
    tree: {
      name: "Région 1 (Yamoussoukro)",
      districts: [
        {
          name: "District 1 (Centre)",
          groups: ["Groupe Sainte Thérèse", "Groupe Saint Jean", "Groupe Sainte Marie"]
        },
        {
          name: "District 2 (Sud)",
          groups: ["Groupe La Paix", "Groupe Saint Augustin", "Groupe Notre Dame"]
        },
        {
          name: "District 3 (Est)",
          groups: ["Groupe Saint Pierre", "Groupe Saint Paul"]
        },
        {
          name: "District 4 (Nord-Ouest)",
          groups: ["Groupe Saint Joseph", "Groupe de l'Espérance"]
        }
      ]
    }
  },
  districts: [
    {
      id: "district-1",
      name: "District 1 - Yamoussoukro Centre",
      leader: "Chef Kouassi Jean",
      groupCount: 7,
      description: "Le district historique couvrant le centre-ville et les quartiers administratifs. Il regroupe les plus anciennes unités de la région.",
      groups: ["group-1", "group-3"]
    },
    {
      id: "district-2",
      name: "District 2 - Yamoussoukro Sud",
      leader: "Cheftaine Yapi Isabelle",
      groupCount: 6,
      description: "District très actif couvrant les quartiers sud et universitaires, caractérisé par une forte participation des étudiants et des jeunes adultes.",
      groups: ["group-2"]
    },
    {
      id: "district-3",
      name: "District 3 - Yamoussoukro Est",
      leader: "Chef Konan Kouamé",
      groupCount: 8,
      description: "District dynamique s'étendant sur les zones périurbaines de l'est, avec de nombreux projets de développement communautaire et agricole.",
      groups: []
    },
    {
      id: "district-4",
      name: "District 4 - Yamoussoukro Nord-Ouest",
      leader: "Chef Traoré Adama",
      groupCount: 7,
      description: "Couvrant les zones résidentielles et rurales du nord-ouest, ce district est réputé pour ses grands bivouacs et activités en pleine nature.",
      groups: []
    }
  ],
  groups: [
    {
      id: "group-1",
      name: "Groupe Sainte Thérèse",
      districtId: "district-1",
      districtName: "District 1 - Yamoussoukro Centre",
      parish: "Paroisse Sainte Thérèse de l'Enfant Jésus",
      leader: "Chef Kouadio Marc",
      units: "Louveteaux, Éclaireurs, Pionniers, Routiers",
      location: "Quartier Habitat, Yamoussoukro",
      description: "Le groupe Sainte Thérèse est réputé pour son excellence dans l'encadrement des louveteaux et ses activités de solidarité paroissiale."
    },
    {
      id: "group-2",
      name: "Groupe La Paix",
      districtId: "district-2",
      districtName: "District 2 - Yamoussoukro Sud",
      parish: "Paroisse de la Résurrection",
      leader: "Chef Konan Daniel",
      units: "Louveteaux, Éclaireurs, Routiers",
      location: "Quartier 220 Logements, Yamoussoukro",
      description: "Le groupe La Paix organise régulièrement des camps d'échange et est très impliqué dans la protection de l'environnement urbain."
    },
    {
      id: "group-3",
      name: "Groupe Saint Jean",
      districtId: "district-1",
      districtName: "District 1 - Yamoussoukro Centre",
      parish: "Paroisse Saint Jean-Baptiste",
      leader: "Chef Koffi Antoine",
      units: "Louveteaux, Éclaireurs, Pionniers",
      location: "Quartier Assabou, Yamoussoukro",
      description: "Avec plus de 80 jeunes actifs, le groupe Saint Jean est l'un des moteurs de la vie scoute du District Centre."
    }
  ],
  activities: [
    {
      id: "act-1",
      title: "Camp Régional 2024",
      date: "2024-08-20",
      endDate: "2024-08-26",
      location: "Forêt Classée de Yamoussoukro",
      description: "Le grand camp annuel de la Région 1 rassemblant plus de 500 jeunes pour une semaine de camping, d'ateliers sur le développement durable, de jeux de piste géants et de veillées fraternelles sous les étoiles.",
      leader: "Chef N'Guessan Roger",
      type: "Régionale",
      status: "À venir",
      image: "img/training.png"
    },
    {
      id: "act-2",
      title: "Journée de l'Amitié Scoute",
      date: "2024-06-15",
      endDate: "2024-06-15",
      location: "Complexe Sportif de Yamoussoukro",
      description: "Une journée d'échanges sportifs, de jeux coopératifs et de partage culturel entre tous les districts. Une occasion idéale pour les jeunes de nouer de nouvelles amitiés scoutes.",
      leader: "Cheftaine Yapi Isabelle",
      type: "District",
      status: "En cours",
      image: "img/campfire.png"
    },
    {
      id: "act-3",
      title: "Formation des Chefs et Cheftaines",
      date: "2024-07-10",
      endDate: "2024-07-12",
      location: "Centre Diocésain de Formation",
      description: "Session intensive de formation pédagogique pour les responsables d'unités (chefs de meute, de troupe et de clan). Au programme : psychologie de l'enfant, techniques de campisme, secourisme et gestion administrative.",
      leader: "Chef Kouamé Bernard",
      type: "Régionale",
      status: "À venir",
      image: "img/hero.png"
    },
    {
      id: "act-4",
      title: "Sortie Nature & Randonnée",
      date: "2024-05-05",
      endDate: "2024-05-05",
      location: "Zone de Réserve de la Marahoué",
      description: "Une randonnée d'exploration de 15 km pour la branche Éclaireurs, axée sur la cartographie, l'orientation à la boussole et l'observation de la biodiversité locale.",
      leader: "Chef Konan Daniel",
      type: "Groupe",
      status: "Terminée",
      image: "img/training.png"
    },
    {
      id: "act-5",
      title: "Veillée spirituelle de Pentecôte",
      date: "2024-05-18",
      endDate: "2024-05-19",
      location: "Basilique Notre-Dame de la Paix",
      description: "Cérémonie de prière, de chants et de méditation pour les chefs et aînés de la région, suivie d'un temps de partage et de fraternité.",
      leader: "Aumônier Régional",
      type: "Unités",
      status: "Terminée",
      image: "img/campfire.png"
    }
  ],
  news: [
    {
      id: "news-1",
      title: "Lancement officiel de l'année scoute 2024 - 2025",
      date: "2024-05-12",
      image: "img/hero.png",
      summary: "La rentrée scoute régionale est annoncée. Découvrez les dates clés, le thème de l'année et les modalités d'inscription pour tous les groupes.",
      content: "Le Bureau Régional a le plaisir d'annoncer le lancement officiel de la nouvelle année scoute sous le thème national : 'Scouts de Côte d'Ivoire, artisans de paix et de citoyenneté responsable'. La cérémonie d'ouverture aura lieu le dimanche 15 octobre à la paroisse Sainte Thérèse. Tous les districts sont invités à mobiliser leurs effectifs. Les trousses d'inscription contenant les nouvelles fiches d'adhésion et le règlement des assurances sont d'ores et déjà disponibles au secrétariat.",
      author: "Secrétariat Régional"
    },
    {
      id: "news-2",
      title: "Formation réussie pour les chefs et cheftaines de Yamoussoukro",
      date: "2024-05-10",
      image: "img/training.png",
      summary: "Retour en images sur le stage de formation de deuxième degré (badge de bois) qui s'est tenu le week-end dernier au centre régional.",
      content: "Plus de 45 chefs et cheftaines venus des quatre districts de Yamoussoukro ont participé au stage de formation résidentiel. Durant trois jours, sous la direction des formateurs nationaux, les stagiaires ont approfondi leurs connaissances des méthodes scoutes, de la gestion de projets de jeunes et de l'animation de grands camps. Félicitations à tous les récipiendaires !",
      author: "Commissariat à la Formation"
    },
    {
      id: "news-3",
      title: "Rappel : Cotisation et assurance annuelle 2024",
      date: "2024-05-08",
      image: "img/campfire.png",
      summary: "Le trésorier régional rappelle à l'ensemble des chefs de groupe l'obligation de finaliser les reversements de cotisations avant le 30 juin.",
      content: "Afin de garantir la couverture d'assurance de l'ensemble de nos jeunes lors des camps d'été, le Bureau Régional rappelle que le versement des cotisations annuelles (part nationale et part régionale) doit être effectué au plus tard le 30 juin 2024. Aucun groupe non à jour de ses cotisations ne sera autorisé à organiser un camp d'été officiel ou à participer au Camp Régional.",
      author: "Trésorerie Régionale"
    }
  ],
  gallery: [
    { id: "img-1", url: "img/hero.png", title: "Cérémonie solennelle de promesse", date: "2024-04-12", type: "Régionales", year: "2024" },
    { id: "img-2", url: "img/campfire.png", title: "Grande veillée autour du feu", date: "2024-02-18", type: "Districts", year: "2024" },
    { id: "img-3", url: "img/training.png", title: "Atelier froissartage et construction", date: "2024-03-05", type: "Groupes", year: "2024" },
    { id: "img-4", url: "img/hero.png", title: "Formation des responsables régionaux", date: "2023-11-20", type: "Régionales", year: "2023" },
    { id: "img-5", url: "img/training.png", title: "Camp scout de Pâques 2023", date: "2023-04-10", type: "Unités", year: "2023" },
    { id: "img-6", url: "img/campfire.png", title: "Jeux d'orientation et de piste", date: "2023-07-15", type: "Groupes", year: "2023" }
  ],
  documents: [
    { id: "doc-1", title: "Programme des activités régionales 2024", type: "Programme", size: "2.4 Mo", date: "2024-05-15" },
    { id: "doc-2", title: "Règlement intérieur de la Région 1 (Version validée)", type: "Règlement", size: "1.2 Mo", date: "2024-05-12" },
    { id: "doc-3", title: "Autorisation parentale vierge (Camp d'été)", type: "Formulaire", size: "520 Ko", date: "2024-05-10" },
    { id: "doc-4", title: "Calendrier annuel des districts 2024", type: "Calendrier", size: "1.8 Mo", date: "2024-05-08" },
    { id: "doc-5", title: "Lettre d'information aux parents d'éléments", type: "Information", size: "850 Ko", date: "2024-05-05" }
  ],
  contact: {
    address: "Secrétariat Régional des Scouts, Quartier Habitat (Face à l'église Sainte Thérèse), Yamoussoukro, Côte d'Ivoire",
    email: "contact@scoutregion1.ci",
    phone: "+225 07 12 34 56 78 / +225 05 98 76 54 32",
    hours: "Lundi - Vendredi : 08h00 - 17h00 | Samedi : 08h00 - 12h00",
    facebook: "https://facebook.com/scoutregion1yackro",
    twitter: "https://twitter.com/scoutregion1",
    instagram: "https://instagram.com/scoutregion1"
  }
};

// Charge les données depuis le localStorage, ou initialise avec les données par défaut si inexistant
function getScoutData() {
  const data = localStorage.getItem("scout_region1_data");
  if (!data) {
    localStorage.setItem("scout_region1_data", JSON.stringify(DEFAULT_SCOUT_DATA));
    return DEFAULT_SCOUT_DATA;
  }
  return JSON.parse(data);
}

// Enregistre les données dans le localStorage
function saveScoutData(data) {
  localStorage.setItem("scout_region1_data", JSON.stringify(data));
}
