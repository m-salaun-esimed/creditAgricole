
export const EVENTS = [
    {
        id: 1,
        title: "Jardin Partagé - Plantations d'hiver",
        type: "event",
        category: "Nature",
        lat: 48.8566,
        lng: 2.3522,
        date: "2023-11-15T14:00:00",
        attendees: 12,
        description: "Rejoignez-nous pour préparer le jardin pour l'hiver !",
        author: "Association Verte"
    },
    {
        id: 2,
        title: "Atelier Réparation Vélo",
        type: "event",
        category: "Bricolage",
        lat: 48.8606,
        lng: 2.3476,
        date: "2023-11-18T10:00:00",
        attendees: 5,
        description: "Apprenez à réparer votre vélo avec nos outils.",
        author: "CycloPotes"
    },
    {
        id: 3,
        title: "Café des Langues",
        type: "event",
        category: "Culture",
        lat: 48.8526,
        lng: 2.3488,
        date: "2023-11-20T18:00:00",
        attendees: 24,
        description: "Venez échanger dans toutes les langues autour d'un verre.",
        author: "Polyglot Club"
    }
];

export const NEEDS = [
    {
        id: 101,
        title: "Création club de Rugby - La Beaucaire",
        type: "need",
        category: "Sport & Jeunesse",
        lat: 43.1250,
        lng: 5.9300,
        date: "11/15",
        status: "open",
        description: "Nous lançons un club de rugby pour les jeunes du quartier de La Beaucaire. Recherche entraîneurs bénévoles et matériel.",
        author: "Collectif Beaucaire Ovalie"
    },
    {
        id: 102,
        title: "Lancement Épicerie Solidaire",
        type: "need",
        category: "Solidarité",
        lat: 43.1200,
        lng: 5.9350,
        date: "11/18",
        status: "active",
        description: "Projet d'épicerie coopérative et solidaire en centre-ville. Besoin de compétences en gestion et logistique pour le démarrage.",
        author: "Assoc. Panier Toulonnais"
    },
    {
        id: 103,
        title: "Jardin Partagé - Quartier Pont du Las",
        type: "need",
        category: "Environnement",
        lat: 43.1300,
        lng: 5.9200,
        date: "11/20",
        status: "open",
        description: "Transformation d'une friche urbaine en jardin potager collectif. Appel aux mains vertes et aux dons d'outils !",
        author: "Les Jardiniers du Las"
    },
    {
        id: 104,
        title: "Café Associatif & Culturel",
        type: "need",
        category: "Culture",
        lat: 43.1150,
        lng: 5.9400,
        date: "Recherche local",
        status: "active",
        description: "Création d'un tiers-lieu convivial pour expositions et débats. Nous cherchons un local et des bénévoles pour l'aménagement.",
        author: "Collectif Culture 83"
    },
    {
        id: 105,
        title: "Rénovation Local Jeunes",
        type: "need",
        category: "Bricolage",
        lat: 43.1220,
        lng: 5.9280,
        date: "Chantier participatif",
        status: "open",
        description: "Chantier participatif pour repeindre et aménager le nouveau foyer des jeunes. Venez avec vos pinceaux !",
        author: "Maison de Quartier"
    }
];

export const STATS = {
    activeUsers: 1240,
    eventsThisMonth: 45,
    connectionsMade: 328,
    topZone: "Toulon"
};
