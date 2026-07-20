/**
 * ============================================================================
 *  data.js — Contenu du site FACEM
 * ============================================================================
 *  ⚠️  CONTENU D'EXEMPLE (fictif) — à remplacer par vos vrais textes,
 *      clubs, articles et partenaires. Tout le contenu de démonstration est
 *      centralisé ici pour que ce soit facile à modifier sans toucher au HTML.
 *
 *  Quand le backend Spring Boot sera prêt, il suffira de remplacer les
 *  tableaux ci-dessous par des appels fetch() vers l'API (voir api.js pour
 *  la structure déjà préparée à cet effet).
 * ============================================================================
 */

const SITE_CONFIG = {
  orgShortName: "FACEM",
  orgFullName: "FACEM — Fédération des Associations, Clubs et Mouvements",
  university: "Université du Lac Tanganyika (ULT)",
  tagline: "Là où les idées deviennent des communautés",
  city: "Bujumbura, Burundi",
  address: "Campus de l'Université du Lac Tanganyika, Bujumbura, Burundi",
  email: "facem@ult.edu.bi",
  phone: "+257 79 000 000",
  hours: "Lundi – Vendredi : 8h00 – 17h00",
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#"
  }
};

const CLUBS = [
  {
    id: "club-informatique",
    name: "Club Informatique & Innovation",
    category: "Technologie",
    tag: "TECHNOLOGIE",
    gradient: ["#181c22", "#3980f4"],
    summary: "Développement web, intelligence artificielle et robotique éducative. Le laboratoire des bâtisseurs numériques de l'ULT.",
    description: "Le Club Informatique & Innovation réunit les étudiants passionnés de programmation, de données et de systèmes. Il organise des ateliers pratiques, des hackathons inter-facultés et accompagne les projets numériques portés par les étudiants de l'ULT.",
    members: 68,
    founded: 2019,
    tags: ["Programmation", "IA", "Robotique"],
    meetings: "Tous les mercredis, 16h00 — Salle Informatique B12",
    projects: [
      { name: "Projet Sentinel", desc: "Système de surveillance intelligent pour la sécurité du campus, basé sur la vision par ordinateur." },
      { name: "ULT Connect", desc: "Application mobile pour centraliser l'emploi du temps et les annonces des clubs de l'université." }
    ],
    timeline: [
      { title: "Assemblée générale", place: "Amphithéâtre A, 16h00", desc: "Accueil des nouveaux membres et présentation du thème du hackathon de printemps.", when: "Mardi, 16h00" },
      { title: "Soirée démo", place: "Salle B12 / En ligne", desc: "Présentation libre des projets personnels des membres pour recueillir des retours.", when: "Vendredi, 17h00" }
    ]
  },
  {
    id: "club-environnement",
    name: "Club Environnement & Lac Tanganyika",
    category: "Environnement",
    tag: "ENVIRONNEMENT",
    gradient: ["#0f3d2e", "#22d3ee"],
    summary: "Sensibilisation et actions concrètes pour la préservation du lac Tanganyika et de son écosystème.",
    description: "Ce club fédère les étudiants engagés pour la protection du lac Tanganyika : nettoyage des rives, sensibilisation des communautés riveraines, projets de recherche sur la biodiversité lacustre et reforestation autour du campus.",
    members: 54,
    founded: 2017,
    tags: ["Écologie", "Recherche", "Communauté"],
    meetings: "Tous les samedis, 9h00 — Rives du campus",
    projects: [
      { name: "Rives Propres", desc: "Campagnes mensuelles de nettoyage des berges du lac avec les communautés locales." },
      { name: "Observatoire de la biodiversité", desc: "Suivi participatif des espèces aquatiques du lac Tanganyika." }
    ],
    timeline: [
      { title: "Sortie terrain", place: "Plage universitaire", desc: "Collecte de déchets et sensibilisation des riverains.", when: "Samedi, 9h00" },
      { title: "Atelier reforestation", place: "Zone campus nord", desc: "Plantation d'arbres avec les étudiants de première année.", when: "Dimanche, 8h00" }
    ]
  },
  {
    id: "club-culture-arts",
    name: "Club Culture & Arts du Burundi",
    category: "Arts & Culture",
    tag: "ARTS & CULTURE",
    gradient: ["#3b1750", "#ff6fae"],
    summary: "Danse, tambour, théâtre et arts visuels : la mémoire vivante et créative de l'ULT.",
    description: "Le Club Culture & Arts valorise le patrimoine culturel burundais à travers la danse traditionnelle, le tambour, le théâtre engagé et les arts visuels. Il organise des spectacles sur le campus et représente l'ULT lors des événements culturels nationaux.",
    members: 91,
    founded: 2015,
    tags: ["Danse", "Théâtre", "Patrimoine"],
    meetings: "Tous les jeudis, 17h00 — Salle culturelle",
    projects: [
      { name: "Nuit du Patrimoine", desc: "Soirée annuelle de valorisation des danses et musiques traditionnelles burundaises." },
      { name: "Fresque du campus", desc: "Réalisation collective d'une fresque murale racontant l'histoire de l'ULT." }
    ],
    timeline: [
      { title: "Répétition tambour", place: "Salle culturelle", desc: "Session ouverte à tous les niveaux, débutants bienvenus.", when: "Jeudi, 17h00" },
      { title: "Représentation publique", place: "Grand amphithéâtre", desc: "Spectacle de fin de trimestre ouvert à toute la communauté universitaire.", when: "Samedi, 15h00" }
    ]
  },
  {
    id: "club-debat-leadership",
    name: "Club Débat & Leadership",
    category: "Leadership",
    tag: "LEADERSHIP",
    gradient: ["#181c22", "#6b38d4"],
    summary: "L'art de la parole, de l'argumentation et de la prise de décision au service des futurs cadres.",
    description: "Doyen des clubs de l'ULT, le Club Débat & Leadership forme les étudiants à la prise de parole en public, à l'argumentation structurée et à la conduite de projets. Il organise chaque année le tournoi inter-facultés de débat.",
    members: 47,
    founded: 2005,
    tags: ["Debat", "Prise de parole", "Gouvernance"],
    meetings: "Tous les lundis, 16h30 — Salle des conférences",
    projects: [
      { name: "Tournoi Inter-Facultés", desc: "Compétition annuelle de débat réunissant toutes les facultés de l'ULT." },
      { name: "École du Leadership", desc: "Cycle de formation pour les délégués et responsables associatifs étudiants." }
    ],
    timeline: [
      { title: "Séance d'entraînement", place: "Salle des conférences", desc: "Débat contradictoire sur un sujet d'actualité, ouvert au public.", when: "Lundi, 16h30" },
      { title: "Finale du tournoi", place: "Grand amphithéâtre", desc: "Finale du tournoi inter-facultés devant un jury d'enseignants.", when: "Vendredi, 14h00" }
    ]
  },
  {
    id: "club-entrepreneuriat",
    name: "Club Entrepreneuriat & Carrières",
    category: "Entrepreneuriat",
    tag: "ENTREPRENEURIAT",
    gradient: ["#182022", "#39c4f4"],
    summary: "Accompagner les étudiants porteurs de projets, de l'idée au business plan.",
    description: "Ce club accompagne les étudiants dans le développement de projets entrepreneuriaux : ateliers de rédaction de business plan, mise en relation avec des partenaires économiques locaux, et concours annuel de pitch.",
    members: 39,
    founded: 2021,
    tags: ["Business plan", "Pitch", "Réseau"],
    meetings: "Un mardi sur deux, 16h00 — Incubateur ULT",
    projects: [
      { name: "Pitch Day", desc: "Concours annuel de présentation de projets devant des entrepreneurs partenaires." },
      { name: "Mentorat Alumni", desc: "Programme de mentorat avec d'anciens étudiants devenus entrepreneurs." }
    ],
    timeline: [
      { title: "Atelier Business Model", place: "Incubateur ULT", desc: "Construction du modèle économique d'un projet étudiant.", when: "Mardi, 16h00" },
      { title: "Rencontre partenaires", place: "Salle B4", desc: "Session de réseautage avec des entreprises locales.", when: "Jeudi, 15h00" }
    ]
  },
  {
    id: "club-sante-bienetre",
    name: "Club Santé & Bien-être Étudiant",
    category: "Bien-être",
    tag: "BIEN-ÊTRE",
    gradient: ["#1a1030", "#8455ef"],
    summary: "Sport, santé mentale et vie équilibrée : prendre soin des étudiants de l'ULT.",
    description: "Le Club Santé & Bien-être promeut une vie étudiante équilibrée à travers des séances de sport collectif, des ateliers de sensibilisation à la santé mentale et un espace d'écoute entre pairs.",
    members: 62,
    founded: 2020,
    tags: ["Sport", "Santé mentale", "Entraide"],
    meetings: "Tous les dimanches, 7h00 — Terrain omnisports",
    projects: [
      { name: "Cercle d'écoute", desc: "Groupes de parole hebdomadaires animés par des étudiants formés." },
      { name: "Semaine du bien-être", desc: "Semaine d'activités sportives et de sensibilisation ouverte à tout le campus." }
    ],
    timeline: [
      { title: "Séance de sport collectif", place: "Terrain omnisports", desc: "Football, volley-ball et étirements collectifs.", when: "Dimanche, 7h00" },
      { title: "Cercle d'écoute", place: "Espace détente", desc: "Discussion libre et confidentielle entre étudiants.", when: "Mercredi, 18h00" }
    ]
  }
];

const ARTICLES = [
  {
    id: "robotique-sante-regionale",
    title: "Comment le Club Informatique redéfinit l'accès aux soins dans la région",
    category: "Innovation",
    excerpt: "Retour sur la collaboration inter-facultés qui a permis une avancée dans la conception de dispositifs médicaux low-cost pour les cliniques régionales.",
    author: "Alexandre Nshimirimana",
    date: "14 juillet 2026",
    readTime: "6 min",
    gradient: ["#181c22", "#3980f4"],
    spotlight: true,
    content: [
      "Depuis deux ans, une équipe d'étudiants du Club Informatique & Innovation travaille en partenariat avec la faculté de médecine sur des prototypes de dispositifs médicaux abordables, pensés pour les besoins des cliniques rurales autour du lac Tanganyika.",
      "Le projet, baptisé « Pulse », combine capteurs low-cost et traitement embarqué pour permettre un premier diagnostic à distance dans des zones où l'accès aux équipements médicaux reste limité.",
      "« L'objectif n'est pas seulement d'aller plus vite, c'est de percevoir la réalité du terrain à travers un outil qui n'existait pas encore », explique l'un des porteurs du projet.",
      "Au-delà de la prouesse technique, l'initiative illustre une dynamique plus large à l'ULT : décloisonner les facultés pour faire naître des projets à impact réel sur la région."
    ]
  },
  {
    id: "avenir-architecture-durable-campus",
    title: "L'avenir de l'architecture durable sur le campus",
    category: "Environnement",
    excerpt: "Le Club Environnement présente ses nouvelles initiatives de jardins verticaux et de gestion de l'eau sur le campus de l'ULT.",
    author: "Divine Irakoze",
    date: "9 juillet 2026",
    readTime: "5 min",
    gradient: ["#0f3d2e", "#22d3ee"],
    content: [
      "Le Club Environnement & Lac Tanganyika a présenté cette semaine son plan pour végétaliser davantage les espaces communs du campus, avec un accent particulier sur la gestion durable de l'eau de pluie.",
      "Trois jardins pilotes seront installés d'ici la fin de l'année, conçus et entretenus par les étudiants membres du club en collaboration avec les services techniques de l'université.",
      "Ce projet s'inscrit dans une réflexion plus large sur le rôle du campus comme vitrine des bonnes pratiques environnementales pour toute la région du lac Tanganyika."
    ]
  },
  {
    id: "evolution-identite-visuelle-medias-etudiants",
    title: "L'évolution de l'identité visuelle dans les médias étudiants",
    category: "Design",
    excerpt: "Comment les nouvelles tendances graphiques transforment les publications et supports de communication des clubs de l'ULT.",
    author: "Cédric Manirakiza",
    date: "2 juillet 2026",
    readTime: "4 min",
    gradient: ["#3b1750", "#ff6fae"],
    content: [
      "Affiches, réseaux sociaux, bulletins internes : les clubs étudiants de l'ULT investissent de plus en plus dans une identité visuelle soignée pour faire rayonner leurs activités.",
      "Le Club Culture & Arts a notamment lancé un atelier régulier de design graphique ouvert à tous les clubs souhaitant améliorer leur communication.",
      "Cette montée en compétence collective contribue à donner une image plus professionnelle et cohérente à la vie associative du campus."
    ]
  },
  {
    id: "mentorat-nouveau-reseau",
    title: "Pourquoi le mentorat entre pairs devient le nouveau réseau",
    category: "Communauté",
    excerpt: "Plongée dans le programme de mentorat du Club Entrepreneuriat & Carrières et son impact sur l'insertion professionnelle des diplômés.",
    author: "Dr. Aline Ndayishimiye",
    date: "24 juin 2026",
    readTime: "7 min",
    gradient: ["#182022", "#39c4f4"],
    content: [
      "Lancé il y a trois ans, le programme de mentorat Alumni du Club Entrepreneuriat & Carrières met en relation étudiants et anciens diplômés de l'ULT devenus entrepreneurs ou cadres dans la région des Grands Lacs.",
      "Plus de 80 binômes ont déjà été formés, avec un impact mesurable sur la confiance des étudiants dans la construction de leur projet professionnel.",
      "Le succès du programme inspire aujourd'hui d'autres clubs de l'université à mettre en place leurs propres réseaux d'anciens."
    ]
  },
  {
    id: "tournoi-debat-2026",
    title: "Le tournoi inter-facultés de débat revient pour sa 20e édition",
    category: "Événement",
    excerpt: "Le Club Débat & Leadership célèbre deux décennies de joutes oratoires sur le campus de l'ULT.",
    author: "Alexandre Nshimirimana",
    date: "18 juin 2026",
    readTime: "3 min",
    gradient: ["#181c22", "#6b38d4"],
    content: [
      "Le Club Débat & Leadership, doyen des associations étudiantes de l'ULT, organise cette année la 20e édition de son tournoi inter-facultés.",
      "Huit équipes représentant les différentes facultés s'affronteront sur des sujets de société, d'économie et de gouvernance locale.",
      "La finale se tiendra au Grand Amphithéâtre devant un jury composé d'enseignants et d'anciens champions du tournoi."
    ]
  },
  {
    id: "semaine-bien-etre",
    title: "Retour sur la Semaine du bien-être étudiant",
    category: "Bien-être",
    excerpt: "Sport, ateliers d'écoute et sensibilisation à la santé mentale : le bilan d'une semaine dédiée aux étudiants de l'ULT.",
    author: "Divine Irakoze",
    date: "10 juin 2026",
    readTime: "4 min",
    gradient: ["#1a1030", "#8455ef"],
    content: [
      "Organisée par le Club Santé & Bien-être Étudiant, la Semaine du bien-être a rassemblé plus de 300 participants autour d'activités sportives, d'ateliers de sensibilisation et de séances d'écoute entre pairs.",
      "L'édition de cette année a mis un accent particulier sur la santé mentale, un sujet encore trop peu abordé dans le milieu universitaire burundais.",
      "Face au succès de l'initiative, le club prévoit d'organiser cet événement deux fois par an."
    ]
  }
];

const PARTNERS = [
  { name: "Banque de Développement du Lac", type: "Partenaire financier", desc: "Soutient les bourses d'innovation étudiante et le fonds de démarrage des projets entrepreneuriaux." },
  { name: "Tanganyika Tech Hub", type: "Partenaire technologique", desc: "Accueille des stages et hackathons pour les membres du Club Informatique & Innovation." },
  { name: "ONG Eaux Vives", type: "Partenaire environnemental", desc: "Collabore avec le Club Environnement sur les campagnes de préservation du lac Tanganyika." },
  { name: "Radio Campus ULT", type: "Partenaire médias", desc: "Diffuse les activités et interviews des clubs auprès de toute la communauté universitaire." }
];

const NAV_LINKS = [
  { label: "Accueil", href: "index.html" },
  { label: "Clubs", href: "clubs.html" },
  { label: "Magazine", href: "magazine.html" },
  { label: "À propos", href: "about.html" },
  { label: "Partenaires", href: "partners.html" },
  { label: "Contact", href: "contact.html" }
];
