import {
    MdSelfImprovement, MdDirectionsRun, MdFitnessCenter, MdHiking,
    MdRestaurant, MdCake, MdYard, MdBuild, MdBrush, MdCreate,
    MdCameraAlt, MdMusicNote, MdMenuBook, MdCode, MdGamepad,
    MdCasino, MdFavorite, MdEco, MdLanguage, MdFlight, MdMovie,
    MdTheaterComedy, MdHistoryEdu, MdScience, MdMemory, MdCheckroom, MdPets,
    MdGroups, MdWork, MdBusinessCenter, MdLightbulb, MdChatBubble, MdHandyman
} from 'react-icons/md';

// Fallback icon
import { MdHelpOutline } from 'react-icons/md';

const iconMap = {
    yoga: MdSelfImprovement,
    running: MdDirectionsRun,
    meditation: MdSelfImprovement,
    fitness: MdFitnessCenter,
    hiking: MdHiking,
    cooking: MdRestaurant,
    baking: MdCake,
    gardening: MdYard,
    diy: MdBuild,
    painting: MdBrush,
    drawing: MdCreate,
    photography: MdCameraAlt,
    music: MdMusicNote,
    reading: MdMenuBook,
    writing: MdCreate,
    coding: MdCode,
    gaming: MdGamepad,
    boardgames: MdCasino,
    volunteering: MdFavorite,
    ecology: MdEco,
    languages: MdLanguage,
    travel: MdFlight,
    cinema: MdMovie,
    theater: MdTheaterComedy,
    dance: MdMusicNote,
    history: MdHistoryEdu,
    science: MdScience,
    tech: MdMemory,
    fashion: MdCheckroom,
    pets: MdPets,
    // Banking / Pro Categories
    conference: MdGroups,
    atelier: MdLightbulb,
    networking: MdChatBubble,
    recrutement: MdWork,
    seminaire: MdBusinessCenter,
    workshop: MdHandyman,
    rencontre: MdGroups
};

export const getIcon = (id) => {
    return iconMap[id] || MdHelpOutline;
};
