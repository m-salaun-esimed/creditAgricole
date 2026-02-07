import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Share2, Heart, User } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet default icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

import Toast from '../components/UI/Toast';
import ShareModal from '../components/UI/ShareModal';

const EventDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isJoined, setIsJoined] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [showShareModal, setShowShareModal] = useState(false);

    useEffect(() => {
        // Check if joined
        const joinedEvents = JSON.parse(localStorage.getItem('joinedEvents') || '[]');
        setIsJoined(joinedEvents.includes(Number(id)) || joinedEvents.includes(String(id)));

        console.log("Attempting to fetch event with ID:", id); // DEBUG LOG
        fetch(`http://localhost:3000/events/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Network response was not ok');
                }
                return res.json();
            })
            .then(data => {
                setEvent(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching event details:", err);
                setEvent(null);
                setLoading(false);
            });
    }, [id]);

    const handleJoin = () => {
        const joinedEvents = JSON.parse(localStorage.getItem('joinedEvents') || '[]');
        let newJoinedEvents;
        let message;

        if (isJoined) {
            newJoinedEvents = joinedEvents.filter(eventId => eventId !== Number(id) && eventId !== String(id));
            message = "Inscription annulée";
            setIsJoined(false);
        } else {
            newJoinedEvents = [...joinedEvents, event.id];
            message = "Inscription validée ! 🎟️";
            setIsJoined(true);
        }

        localStorage.setItem('joinedEvents', JSON.stringify(newJoinedEvents));
        setToastMessage(message);
        setShowToast(true);
    };

    if (loading) return <div className="h-screen flex items-center justify-center">Chargement...</div>;
    if (!event) return <div className="h-screen flex items-center justify-center">Événement introuvable</div>;

    return (
        <div className="min-h-screen bg-white pb-24">
            <Toast show={showToast} message={toastMessage} onClose={() => setShowToast(false)} />

            <ShareModal
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                eventUrl={window.location.href}
                eventTitle={event.title}
            />

            {/* Hero Map */}
            <div className="relative h-72 md:h-96 w-full z-0">
                <MapContainer
                    center={[event.lat || 43.1242, event.lng || 5.928]}
                    zoom={13}
                    scrollWheelZoom={false}
                    className="h-full w-full"
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[event.lat || 43.1242, event.lng || 5.928]}>
                        <Popup>
                            {event.title} <br /> {event.location}
                        </Popup>
                    </Marker>
                </MapContainer>

                {/* Overlays */}
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-4 left-4 z-[1000] bg-white/90 backdrop-blur p-2 rounded-full shadow-md text-gray-800 hover:bg-white"
                >
                    <ArrowLeft size={24} />
                </button>
                <div className="absolute top-4 right-4 flex gap-2 z-[1000]">
                    <button
                        onClick={() => setShowShareModal(true)}
                        className="bg-white/90 backdrop-blur p-2 rounded-full shadow-md text-gray-800 hover:bg-white"
                    >
                        <Share2 size={20} />
                    </button>
                    <button className="bg-white/90 backdrop-blur p-2 rounded-full shadow-md text-red-500 hover:bg-white">
                        <Heart size={20} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="px-5 py-6">
                <div className="flex items-center gap-2 mb-2">
                    <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        {event.category}
                    </span>
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    {event.title}
                </h1>

                {/* Info Rows */}
                <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-4">
                        <div className="bg-gray-100 p-2.5 rounded-xl text-gray-600">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">
                                {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
                            </p>
                            <p className="text-sm text-gray-500">
                                {new Date(event.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-gray-100 p-2.5 rounded-xl text-gray-600">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">{event.location}</p>
                            <p className="text-sm text-gray-500">Toulon, France</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-gray-100 p-2.5 rounded-xl text-gray-600">
                            <User size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">Organisé par {event.author}</p>
                            <p className="text-sm text-gray-500">{event.attendees} participants</p>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                    <h2 className="text-lg font-bold text-gray-900 mb-2">À propos</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {event.description}
                        <br /><br />
                        Rejoignez-nous pour ce moment convivial. N'oubliez pas de vous inscrire pour garantir votre place !
                    </p>
                </div>


            </div>

            {/* Sticky Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex items-center justify-between shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20 gap-4">
                <button
                    className="flex-1 py-3.5 rounded-2xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                    onClick={() => alert('Fonctionnalité de chat à venir !')}
                >
                    Poser une question
                </button>
                <button
                    onClick={handleJoin}
                    className={`flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all active:scale-95 shadow-xl ${isJoined
                        ? 'bg-green-100 text-green-700 border-2 border-green-200'
                        : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-primary-500/30'
                        }`}
                >
                    {isJoined ? 'Inscrit ✓' : 'Je participe'}
                </button>
            </div>
        </div>
    );
};

export default EventDetailsPage;
