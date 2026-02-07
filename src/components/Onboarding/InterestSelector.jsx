import React, { useState, useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { getIcon } from '../../utils/iconMap';

const InterestSelector = ({ onComplete }) => {
    const [activities, setActivities] = useState([]);
    const [selected, setSelected] = useState([]);
    const [maxDistance, setMaxDistance] = useState(50);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load existing preferences if any
        const storedDistance = localStorage.getItem('userMaxDistance');
        if (storedDistance) setMaxDistance(Number(storedDistance));

        fetch('http://localhost:3000/activities')
            .then(res => res.json())
            .then(data => {
                setActivities(data);
                setLoading(false);
            })
            .catch(err => console.error("Error fetching activities:", err));
    }, []);

    const toggleInterest = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter(item => item !== id));
        } else {
            if (selected.length < 5) {
                setSelected([...selected, id]);
            }
        }
    };

    const handleSave = () => {
        localStorage.setItem('userInterests', JSON.stringify(selected));
        localStorage.setItem('userMaxDistance', maxDistance.toString());
        onComplete();
    };

    if (loading) return <div className="h-screen flex items-center justify-center">Chargement...</div>;

    return (
        <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center justify-center">
            <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-8 md:p-12">
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-4 text-primary-600">
                        <Sparkles size={48} />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bienvenue sur CLÉA !</h1>
                    <p className="text-gray-600 text-lg mb-2">Sélectionnez vos centres d'intérêt pour découvrir des événements qui vous correspondent vraiment.</p>
                    <p className={`text-sm font-bold ${selected.length === 5 ? 'text-secondary-500' : 'text-primary-600'}`}>
                        {selected.length}/5 sélectionnés
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-5 md:grid-cols-4 gap-4 mb-32">
                    {activities.map((activity) => {
                        const IconComponent = getIcon(activity.id);
                        const isSelected = selected.includes(activity.id);
                        const isDisabled = !isSelected && selected.length >= 5;

                        return (
                            <button
                                key={activity.id}
                                onClick={() => toggleInterest(activity.id)}
                                disabled={isDisabled}
                                className={`relative p-4 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-3 aspect-square
                ${isSelected
                                        ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-md transform scale-105'
                                        : isDisabled
                                            ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed opacity-50'
                                            : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                {isSelected && (
                                    <div className="absolute top-2 right-2 bg-primary-500 text-white rounded-full p-0.5">
                                        <Check size={12} />
                                    </div>
                                )}

                                <IconComponent size={32} />
                                <span className="text-sm font-semibold text-center">{activity.label}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="mb-8">
                    <label className="block text-gray-700 font-bold mb-4 text-center">
                        Rayon de recherche : <span className="text-primary-600">{maxDistance === 100 ? 'Tout le département' : `${maxDistance} km`}</span>
                    </label>
                    <input
                        type="range"
                        min="5"
                        max="100"
                        step="5"
                        value={maxDistance}
                        onChange={(e) => setMaxDistance(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                        <span>5 km</span>
                        <span>50 km</span>
                        <span>100+ km</span>
                    </div>
                </div>

                <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex justify-center z-50">
                    <button
                        onClick={handleSave}
                        disabled={selected.length === 0}
                        className="w-full max-w-md px-12 py-4 bg-blue-600 text-white text-lg font-bold rounded-2xl shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-1"
                    >
                        Valider
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterestSelector;
