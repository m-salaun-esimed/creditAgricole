import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Calendar, Trash2, ArrowRight } from 'lucide-react';

const ProfilePage = () => {
    const navigate = useNavigate();
    const [joinedEvents, setJoinedEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all events to match with stored IDs
        // In a real app, we would fetch only user's events from backend
        const fetchJoinedEvents = async () => {
            const storedJoinedIds = JSON.parse(localStorage.getItem('joinedEvents') || '[]');

            if (storedJoinedIds.length === 0) {
                setJoinedEvents([]);
                setLoading(false);
                return;
            }

            try {
                const res = await fetch('http://localhost:3000/events');
                const allEvents = await res.json();
                const userEvents = allEvents.filter(event => storedJoinedIds.includes(event.id));
                setJoinedEvents(userEvents);
            } catch (err) {
                console.error("Error fetching joined events", err);
            } finally {
                setLoading(false);
            }
        };

        fetchJoinedEvents();
    }, []);

    const handleRemoveEvent = (e, eventId) => {
        e.stopPropagation();
        const updatedEvents = joinedEvents.filter(ev => ev.id !== eventId);
        setJoinedEvents(updatedEvents);

        const storedJoinedIds = JSON.parse(localStorage.getItem('joinedEvents') || '[]');
        const updatedIds = storedJoinedIds.filter(id => id !== eventId);
        localStorage.setItem('joinedEvents', JSON.stringify(updatedIds));
    };

    return (
        <div className="pb-24">
            {/* Header Profile */}
            <div className="bg-white p-6 rounded-3xl shadow-sm mb-6 flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden border-2 border-primary-500 p-1">
                    <div className="w-full h-full rounded-full bg-gray-300 overflow-hidden">
                        <img src={`https://ui-avatars.com/api/?name=Rayan+Doe&background=random`} alt="Profil" className="w-full h-full object-cover" />
                    </div>
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Rayan</h1>
                    <p className="text-gray-500 text-sm">Membre depuis 2026</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full text-xs font-bold">
                            Niveau 3
                        </span>
                        <span className="text-xs text-gray-400">120 points</span>
                    </div>
                </div>
            </div>

            {/* My Events Section */}
            <h2 className="text-xl font-bold text-gray-900 mb-4 px-2">Mes événements ({joinedEvents.length})</h2>

            {loading ? (
                <div className="text-center py-10 text-gray-400">Chargement...</div>
            ) : joinedEvents.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-300">
                    <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 font-medium mb-4">Vous ne participez à aucun événement pour le moment.</p>
                    <button
                        onClick={() => navigate('/feed')}
                        className="bg-primary-600 text-white px-6 py-2 rounded-full font-bold hover:bg-primary-700 transition-colors"
                    >
                        Explorer
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {joinedEvents.map(event => (
                        <div
                            key={event.id}
                            onClick={() => navigate(`/event/${event.id}`)}
                            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 cursor-pointer hover:shadow-md transition-shadow relative group"
                        >
                            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-gray-900 truncate">{event.title}</h3>
                                <div className="flex items-center text-gray-500 text-sm mt-1">
                                    <Calendar size={14} className="mr-1" />
                                    {new Date(event.date).toLocaleDateString()}
                                </div>
                                <div className="flex items-center text-gray-500 text-sm mt-0.5">
                                    <MapPin size={14} className="mr-1" />
                                    {event.location}
                                </div>
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={(e) => handleRemoveEvent(e, event.id)}
                                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>

                            <div className="absolute bottom-4 right-4 text-primary-500">
                                <ArrowRight size={20} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
