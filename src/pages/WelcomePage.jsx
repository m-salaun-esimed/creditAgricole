import React, { useEffect, useState } from 'react';
import * as Avatar from '@radix-ui/react-avatar';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

const WelcomePage = () => {
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="h-screen w-full relative overflow-hidden flex flex-col justify-between p-6">

            {/* Background Image - Absolute text to ensure full coverage */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/nuit_du_code.jpeg"
                    alt="Fond Nuit du Code"
                    className="w-full h-full object-cover"
                />
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/60" />
            </div>

            {/* Header with Partner Logos */}
            <div className={`relative z-10 flex justify-end transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
                <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg flex items-center gap-4">
                    <img
                        src="https://logo-marque.com/wp-content/uploads/2021/03/Credit-Agricole-Logo.png"
                        alt="Crédit Agricole"
                        className="h-8 w-auto object-contain"
                    />
                    <div className="h-6 w-px bg-gray-300"></div>
                    <img
                        src="https://www.univ-tln.fr/local/cache-gd2/39/2e60c166a5dc5c26da439c6c85b68a.jpg?1769176059"
                        alt="Nuit du Code"
                        className="h-8 w-auto object-contain rounded-sm"
                    />
                    <div className="h-6 w-px bg-gray-300"></div>
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/ISEN_M%C3%A9diterran%C3%A9e_Logo.png/960px-ISEN_M%C3%A9diterran%C3%A9e_Logo.png"
                        alt="ISEN Méditerranée"
                        className="h-8 w-auto object-contain"
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className={`relative z-10 mt-auto mb-12 transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

                {/* Social Proof Badge */}


                <div className="mb-4 flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur rounded-2xl border border-white/20 shadow-xl">
                    <MapPin className="text-primary-400" size={32} />
                </div>

                <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
                    CLÉA
                </h1>
                <p className="text-xl text-gray-200 mb-8 max-w-sm leading-relaxed drop-shadow-md">
                    Connecter le local en<br />
                    <span className="font-bold text-primary-400">Provence Alpes Côte d'Azur</span>.
                    <br /><br />
                    Découvrez les événements de Toulon et sa région.
                </p>

                <button
                    onClick={() => navigate('/feed')}
                    className="w-full bg-white text-gray-900 font-bold text-lg py-4 rounded-2xl shadow-xl hover:bg-gray-100 transition-all active:scale-95 flex items-center justify-center gap-2 group border-2 border-transparent hover:border-primary-100"
                >
                    Rejoindre ma ville
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
};

export default WelcomePage;
