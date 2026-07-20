package com.FACEM.FACEMProject.config;

import com.FACEM.FACEMProject.entity.*;
import com.FACEM.FACEMProject.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    @Autowired private UserRepository userRepository;
    @Autowired private RoleRepository roleRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private ClubRepository clubRepository;
    @Autowired private ArticleRepository articleRepository;
    @Autowired private PartnerRepository partnerRepository;

    @Override
    public void run(String... args) {
        initAdmin();
        tryInit(this::initClubs, "clubs");
        tryInit(this::initArticles, "articles");
        tryInit(this::initPartners, "partners");
    }

    private void tryInit(Runnable init, String name) {
        try {
            init.run();
        } catch (Exception e) {
            log.warn("Initialisation des {} impossible (table peut-etre absente): {}", name, e.getMessage());
        }
    }

    private void initAdmin() {
        Role adminRole = roleRepository.findById(1L).orElseGet(() -> {
            Role role = new Role();
            role.setNom("admin");
            return roleRepository.save(role);
        });

        userRepository.findByEmail("faceadmin@gmail.com").ifPresent(user -> {
            if (!user.getPassword().startsWith("$2a$") && !user.getPassword().startsWith("$2b$")) {
                user.setPassword(passwordEncoder.encode(user.getPassword()));
                userRepository.save(user);
            }
        });
    }

    private void initClubs() {
        if (clubRepository.count() > 0) return;

        saveClub("club-informatique", "Club Informatique & Innovation", "Technologie", "TECHNOLOGIE",
                "#181c22", "#3980f4",
                "Développement web, intelligence artificielle et robotique éducative. Le laboratoire des bâtisseurs numériques de l'ULT.",
                "Le Club Informatique & Innovation réunit les étudiants passionnés de programmation, de données et de systèmes. Il organise des ateliers pratiques, des hackathons inter-facultés et accompagne les projets numériques portés par les étudiants de l'ULT.",
                68, 2019, "Tous les mercredis, 16h00 — Salle Informatique B12",
                List.of("Programmation", "IA", "Robotique"),
                List.of("Projet Sentinel", "ULT Connect"),
                List.of("Système de surveillance intelligent pour la sécurité du campus.", "Application mobile pour centraliser l'emploi du temps des clubs."),
                List.of("Assemblée générale", "Soirée démo"),
                List.of("Amphithéâtre A, 16h00", "Salle B12 / En ligne"),
                List.of("Accueil des nouveaux membres.", "Présentation des projets personnels."),
                List.of("Mardi, 16h00", "Vendredi, 17h00"));

        saveClub("club-environnement", "Club Environnement & Lac Tanganyika", "Environnement", "ENVIRONNEMENT",
                "#0f3d2e", "#22d3ee",
                "Sensibilisation et actions concrètes pour la préservation du lac Tanganyika et de son écosystème.",
                "Ce club fédère les étudiants engagés pour la protection du lac Tanganyika : nettoyage des rives, sensibilisation des communautés riveraines, projets de recherche sur la biodiversité lacustre et reforestation autour du campus.",
                54, 2017, "Tous les samedis, 9h00 — Rives du campus",
                List.of("Écologie", "Recherche", "Communauté"),
                List.of("Rives Propres", "Observatoire de la biodiversité"),
                List.of("Campagnes mensuelles de nettoyage des berges.", "Suivi participatif des espèces aquatiques."),
                List.of("Sortie terrain", "Atelier reforestation"),
                List.of("Plage universitaire", "Zone campus nord"),
                List.of("Collecte de déchets et sensibilisation.", "Plantation d'arbres avec les étudiants."),
                List.of("Samedi, 9h00", "Dimanche, 8h00"));

        saveClub("club-culture-arts", "Club Culture & Arts du Burundi", "Arts & Culture", "ARTS & CULTURE",
                "#3b1750", "#ff6fae",
                "Danse, tambour, théâtre et arts visuels : la mémoire vivante et créative de l'ULT.",
                "Le Club Culture & Arts valorise le patrimoine culturel burundais à travers la danse traditionnelle, le tambour, le théâtre engagé et les arts visuels.",
                91, 2015, "Tous les jeudis, 17h00 — Salle culturelle",
                List.of("Danse", "Théâtre", "Patrimoine"),
                List.of("Nuit du Patrimoine", "Fresque du campus"),
                List.of("Soirée annuelle de valorisation des danses traditionnelles.", "Réalisation collective d'une fresque murale."),
                List.of("Répétition tambour", "Représentation publique"),
                List.of("Salle culturelle", "Grand amphithéâtre"),
                List.of("Session ouverte à tous les niveaux.", "Spectacle de fin de trimestre."),
                List.of("Jeudi, 17h00", "Samedi, 15h00"));

        saveClub("club-debat-leadership", "Club Débat & Leadership", "Leadership", "LEADERSHIP",
                "#181c22", "#6b38d4",
                "L'art de la parole, de l'argumentation et de la prise de décision au service des futurs cadres.",
                "Doyen des clubs de l'ULT, le Club Débat & Leadership forme les étudiants à la prise de parole en public, à l'argumentation structurée et à la conduite de projets.",
                47, 2005, "Tous les lundis, 16h30 — Salle des conférences",
                List.of("Debat", "Prise de parole", "Gouvernance"),
                List.of("Tournoi Inter-Facultés", "École du Leadership"),
                List.of("Compétition annuelle de débat réunissant toutes les facultés.", "Cycle de formation pour les délégués étudiants."),
                List.of("Séance d'entraînement", "Finale du tournoi"),
                List.of("Salle des conférences", "Grand amphithéâtre"),
                List.of("Débat contradictoire sur un sujet d'actualité.", "Finale devant un jury d'enseignants."),
                List.of("Lundi, 16h30", "Vendredi, 14h00"));

        saveClub("club-entrepreneuriat", "Club Entrepreneuriat & Carrières", "Entrepreneuriat", "ENTREPRENEURIAT",
                "#182022", "#39c4f4",
                "Accompagner les étudiants porteurs de projets, de l'idée au business plan.",
                "Ce club accompagne les étudiants dans le développement de projets entrepreneuriaux : ateliers de rédaction de business plan, mise en relation avec des partenaires économiques locaux.",
                39, 2021, "Un mardi sur deux, 16h00 — Incubateur ULT",
                List.of("Business plan", "Pitch", "Réseau"),
                List.of("Pitch Day", "Mentorat Alumni"),
                List.of("Concours annuel de présentation de projets.", "Programme de mentorat avec d'anciens étudiants."),
                List.of("Atelier Business Model", "Rencontre partenaires"),
                List.of("Incubateur ULT", "Salle B4"),
                List.of("Construction du modèle économique d'un projet.", "Session de réseautage avec des entreprises locales."),
                List.of("Mardi, 16h00", "Jeudi, 15h00"));

        saveClub("club-sante-bienetre", "Club Santé & Bien-être Étudiant", "Bien-être", "BIEN-ÊTRE",
                "#1a1030", "#8455ef",
                "Sport, santé mentale et vie équilibrée : prendre soin des étudiants de l'ULT.",
                "Le Club Santé & Bien-être promeut une vie étudiante équilibrée à travers des séances de sport collectif, des ateliers de sensibilisation à la santé mentale.",
                62, 2020, "Tous les dimanches, 7h00 — Terrain omnisports",
                List.of("Sport", "Santé mentale", "Entraide"),
                List.of("Cercle d'écoute", "Semaine du bien-être"),
                List.of("Groupes de parole hebdomadaires animés par des étudiants formés.", "Semaine d'activités sportives ouverte à tout le campus."),
                List.of("Séance de sport collectif", "Cercle d'écoute"),
                List.of("Terrain omnisports", "Espace détente"),
                List.of("Football, volley-ball et étirements collectifs.", "Discussion libre et confidentielle."),
                List.of("Dimanche, 7h00", "Mercredi, 18h00"));
    }

    private void saveClub(String slug, String name, String category, String tag,
                          String ga, String gb, String summary, String description,
                          int members, int founded, String meetings,
                          List<String> tags, List<String> projNames, List<String> projDescs,
                          List<String> evtTitles, List<String> evtPlaces, List<String> evtDescs, List<String> evtWhens) {
        Club club = new Club();
        club.setSlug(slug);
        club.setName(name);
        club.setCategory(category);
        club.setTag(tag);
        club.setGradientA(ga);
        club.setGradientB(gb);
        club.setSummary(summary);
        club.setDescription(description);
        club.setMembers(members);
        club.setFounded(founded);
        club.setMeetings(meetings);
        club.setTags(tags);
        club = clubRepository.save(club);

        for (int i = 0; i < projNames.size(); i++) {
            ClubProject p = new ClubProject();
            p.setName(projNames.get(i));
            p.setDesc(projDescs.get(i));
            p.setClub(club);
            club.getProjects().add(p);
        }
        for (int i = 0; i < evtTitles.size(); i++) {
            ClubEvent e = new ClubEvent();
            e.setTitle(evtTitles.get(i));
            e.setPlace(evtPlaces.get(i));
            e.setDesc(evtDescs.get(i));
            e.setWhen(evtWhens.get(i));
            e.setClub(club);
            club.getTimeline().add(e);
        }
        clubRepository.save(club);
    }

    private void initArticles() {
        if (articleRepository.count() > 0) return;

        saveArticle("robotique-sante-regionale", "Comment le Club Informatique redéfinit l'accès aux soins dans la région",
                "Innovation", "Retour sur la collaboration inter-facultés qui a permis une avancée dans la conception de dispositifs médicaux low-cost.",
                "Alexandre Nshimirimana", "14 juillet 2026", "6 min", "#181c22", "#3980f4", true,
                List.of(
                    "Depuis deux ans, une équipe d'étudiants du Club Informatique & Innovation travaille en partenariat avec la faculté de médecine sur des prototypes de dispositifs médicaux abordables.",
                    "Le projet, baptisé « Pulse », combine capteurs low-cost et traitement embarqué pour permettre un premier diagnostic à distance.",
                    "« L'objectif n'est pas seulement d'aller plus vite, c'est de percevoir la réalité du terrain à travers un outil qui n'existait pas encore ».",
                    "Au-delà de la prouesse technique, l'initiative illustre une dynamique plus large à l'ULT : décloisonner les facultés pour faire naître des projets à impact réel."
                ));

        saveArticle("avenir-architecture-durable-campus", "L'avenir de l'architecture durable sur le campus",
                "Environnement", "Le Club Environnement présente ses nouvelles initiatives de jardins verticaux et de gestion de l'eau.",
                "Divine Irakoze", "9 juillet 2026", "5 min", "#0f3d2e", "#22d3ee", false,
                List.of(
                    "Le Club Environnement & Lac Tanganyika a présenté cette semaine son plan pour végétaliser davantage les espaces communs du campus.",
                    "Trois jardins pilotes seront installés d'ici la fin de l'année, conçus et entretenus par les étudiants membres du club.",
                    "Ce projet s'inscrit dans une réflexion plus large sur le rôle du campus comme vitrine des bonnes pratiques environnementales."
                ));

        saveArticle("evolution-identite-visuelle-medias-etudiants", "L'évolution de l'identité visuelle dans les médias étudiants",
                "Design", "Comment les nouvelles tendances graphiques transforment les publications des clubs de l'ULT.",
                "Cédric Manirakiza", "2 juillet 2026", "4 min", "#3b1750", "#ff6fae", false,
                List.of(
                    "Affiches, réseaux sociaux, bulletins internes : les clubs étudiants de l'ULT investissent de plus en plus dans une identité visuelle soignée.",
                    "Le Club Culture & Arts a notamment lancé un atelier régulier de design graphique ouvert à tous les clubs.",
                    "Cette montée en compétence collective contribue à donner une image plus professionnelle à la vie associative."
                ));

        saveArticle("mentorat-nouveau-reseau", "Pourquoi le mentorat entre pairs devient le nouveau réseau",
                "Communauté", "Plongée dans le programme de mentorat du Club Entrepreneuriat & Carrières.",
                "Dr. Aline Ndayishimiye", "24 juin 2026", "7 min", "#182022", "#39c4f4", false,
                List.of(
                    "Lancé il y a trois ans, le programme de mentorat Alumni met en relation étudiants et anciens diplômés devenus entrepreneurs.",
                    "Plus de 80 binômes ont déjà été formés, avec un impact mesurable sur la confiance des étudiants.",
                    "Le succès du programme inspire aujourd'hui d'autres clubs à mettre en place leurs propres réseaux d'anciens."
                ));

        saveArticle("tournoi-debat-2026", "Le tournoi inter-facultés de débat revient pour sa 20e édition",
                "Événement", "Le Club Débat & Leadership célèbre deux décennies de joutes oratoires sur le campus.",
                "Alexandre Nshimirimana", "18 juin 2026", "3 min", "#181c22", "#6b38d4", false,
                List.of(
                    "Le Club Débat & Leadership organise cette année la 20e édition de son tournoi inter-facultés.",
                    "Huit équipes représentant les différentes facultés s'affronteront sur des sujets de société.",
                    "La finale se tiendra au Grand Amphithéâtre devant un jury composé d'enseignants."
                ));

        saveArticle("semaine-bien-etre", "Retour sur la Semaine du bien-être étudiant",
                "Bien-être", "Sport, ateliers d'écoute et sensibilisation à la santé mentale.",
                "Divine Irakoze", "10 juin 2026", "4 min", "#1a1030", "#8455ef", false,
                List.of(
                    "La Semaine du bien-être a rassemblé plus de 300 participants autour d'activités sportives et d'ateliers de sensibilisation.",
                    "L'édition de cette année a mis un accent particulier sur la santé mentale.",
                    "Face au succès de l'initiative, le club prévoit d'organiser cet événement deux fois par an."
                ));
    }

    private void saveArticle(String slug, String title, String category, String excerpt,
                             String author, String date, String readTime,
                             String ga, String gb, boolean spotlight, List<String> content) {
        Article a = new Article();
        a.setSlug(slug);
        a.setTitle(title);
        a.setCategory(category);
        a.setExcerpt(excerpt);
        a.setAuthor(author);
        a.setDate(date);
        a.setReadTime(readTime);
        a.setGradientA(ga);
        a.setGradientB(gb);
        a.setSpotlight(spotlight);
        a.setContent(content);
        articleRepository.save(a);
    }

    private void initPartners() {
        if (partnerRepository.count() > 0) return;

        savePartner("Banque de Développement du Lac", "Partenaire financier",
                "Soutient les bourses d'innovation étudiante et le fonds de démarrage des projets entrepreneuriaux.");
        savePartner("Tanganyika Tech Hub", "Partenaire technologique",
                "Accueille des stages et hackathons pour les membres du Club Informatique & Innovation.");
        savePartner("ONG Eaux Vives", "Partenaire environnemental",
                "Collabore avec le Club Environnement sur les campagnes de préservation du lac Tanganyika.");
        savePartner("Radio Campus ULT", "Partenaire médias",
                "Diffuse les activités et interviews des clubs auprès de toute la communauté universitaire.");
    }

    private void savePartner(String name, String type, String desc) {
        Partner p = new Partner();
        p.setName(name);
        p.setType(type);
        p.setDesc(desc);
        partnerRepository.save(p);
    }
}
