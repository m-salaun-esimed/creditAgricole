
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
        title: "Besoin de main d'œuvre pour déménagement",
        type: "need",
        category: "Entraide",
        lat: 48.8584,
        lng: 2.3429,
        date: "2023-11-16",
        status: "open",
        description: "Je cherche 2 personnes pour m'aider à monter un canapé au 2ème étage.",
        author: "Marie L."
    },
    {
        id: 102,
        title: "Cours de soutien Maths - Collège",
        type: "need",
        category: "Education",
        lat: 48.8626,
        lng: 2.3556,
        date: "Flexible",
        status: "active",
        description: "Mon fils cherche de l'aide pour ses devoirs de maths.",
        author: "Thomas B."
    }
];

export const STATS = {
    activeUsers: 1240,
    eventsThisMonth: 45,
    connectionsMade: 328,
    topZone: "Marais"
};
