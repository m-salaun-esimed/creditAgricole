import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import InterestSelector from '../components/Onboarding/InterestSelector';
import FeedItem from '../components/Feed/FeedItem';

const HomePage = () => {
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [userInterests, setUserInterests] = useState([]);
    const [loading, setLoading] = useState(true);

    // Phase 5: Like System State
    const [likedEventIds, setLikedEventIds] = useState([]);
    const [currentView, setCurrentView] = useState('foryou'); // 'foryou' or 'likes'

    // Check onboarding status on mount
    useEffect(() => {
        const storedInterests = localStorage.getItem('userInterests');
        const storedLikes = localStorage.getItem('likedEventIds');

        if (storedLikes) {
            setLikedEventIds(JSON.parse(storedLikes));
        }

        if (!storedInterests) {
            setShowOnboarding(true);
        } else {
            setUserInterests(JSON.parse(storedInterests));
            fetchEvents(JSON.parse(storedInterests));
        }
    }, []);

    const fetchEvents = (interests) => {
        fetch('http://localhost:3000/events')
            .then(res => res.json())
            .then(data => {
                setEvents(data);
                // Initial filter based on preferences
                const relevant = data.filter(e => interests.includes(e.category));
                setFilteredEvents(relevant.length > 0 ? relevant : data); // Fallback to all if no matches
                setLoading(false);
            })
            .catch(err => console.error("Error fetching events:", err));
    };

    const toggleLike = (eventId) => {
        let newLikes;
        if (likedEventIds.includes(eventId)) {
            newLikes = likedEventIds.filter(id => id !== eventId);
        } else {
            newLikes = [...likedEventIds, eventId];
        }
        setLikedEventIds(newLikes);
        localStorage.setItem('likedEventIds', JSON.stringify(newLikes));
    };

    const handleOnboardingComplete = () => {
        const storedInterests = localStorage.getItem('userInterests');
        if (storedInterests) {
            const interests = JSON.parse(storedInterests);
            setUserInterests(interests);
            setShowOnboarding(false);
            fetchEvents(interests);
        }
    };

    const handleResetPreferences = () => {
        localStorage.removeItem('userInterests');
        setShowOnboarding(true);
    };

    const handleResetFilters = () => {
        localStorage.setItem('userInterests', '[]'); // Store empty array to prevent onboarding loop
        localStorage.removeItem('userMaxDistance'); // Reset distance
        setUserInterests([]);
        setMaxDistance(100); // Default back to max
        setFilteredEvents(events); // Show all events
    };

    // Determine events to display based on view
    const [maxDistance, setMaxDistance] = useState(50);

    useEffect(() => {
        const storedDistance = localStorage.getItem('userMaxDistance');
        if (storedDistance) setMaxDistance(Number(storedDistance));
    }, []);

    const eventsToDisplay = currentView === 'likes'
        ? events.filter(e => likedEventIds.includes(e.id))
        : events.filter(e => {
            // Logic: 
            // 1. If interests are selected, event must match one of them.
            // 2. AND event must be within maxDistance (if dist exists).
            const matchesInterest = userInterests.length === 0 || userInterests.includes(e.category);
            const matchesDistance = !e.distance || e.distance <= maxDistance; // If no distance on event, show it (or hide it, depending on rule. Assuming show for now).

            return matchesInterest && matchesDistance;
        });

    if (showOnboarding) {
        return <InterestSelector onComplete={handleOnboardingComplete} />;
    }

    return (
        <div className="h-screen w-full bg-black overflow-hidden relative">
            {/* Transparent Floating Header with CA Green Gradient */}
            <div className="absolute top-0 left-0 right-0 z-30 p-4 bg-gradient-to-b from-[#006F4E]/95 to-transparent pointer-events-none">
                <div className="relative flex items-center justify-center pointer-events-auto">

                    {/* Centered Tabs */}
                    <div className="flex gap-6 text-white font-bold text-lg">
                        <button
                            onClick={() => setCurrentView('likes')}
                            className={`${currentView === 'likes' ? 'border-b-2 border-white pb-1' : 'opacity-50 font-normal hover:opacity-80'}`}
                        >
                            Likés
                        </button>
                        <button
                            onClick={() => setCurrentView('foryou')}
                            className={`${currentView === 'foryou' ? 'border-b-2 border-white pb-1' : 'opacity-50 font-normal hover:opacity-80'}`}
                        >
                            Pour toi
                        </button>
                    </div>

                    <div className="absolute right-0 flex items-center gap-4">
                        {/* Filter Reset Button */}
                        {userInterests.length > 0 && currentView === 'foryou' && (
                            <button
                                onClick={handleResetFilters}
                                className="text-white/80 hover:text-white text-xs font-bold uppercase border border-white/30 px-2 py-1 rounded-full backdrop-blur-sm"
                            >
                                Tout voir
                            </button>
                        )}
                        <button
                            onClick={() => setShowOnboarding(true)}
                            className="text-white opacity-80 hover:opacity-100"
                        >
                            <SlidersHorizontal size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Full Screen Scroll Snap Container */}
            <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar scroll-smooth">
                {loading ? (
                    <div className="h-screen flex items-center justify-center text-white">Chargement...</div>
                ) : eventsToDisplay.length === 0 ? (
                    <div className="h-screen flex flex-col items-center justify-center text-white p-6 text-center">
                        <p className="mb-4">
                            {currentView === 'likes' ? "Vous n'avez pas encore liké d'événement." : "Aucun événement ne correspond à vos critères."}
                        </p>
                        {currentView === 'foryou' && (
                            <button onClick={handleResetFilters} className="bg-primary-600 px-6 py-2 rounded-full font-bold">
                                Tout voir
                            </button>
                        )}
                        {currentView === 'likes' && (
                            <button onClick={() => setCurrentView('foryou')} className="bg-white/20 px-6 py-2 rounded-full font-bold">
                                Découvrir
                            </button>
                        )}
                    </div>
                ) : (
                    eventsToDisplay.map(event => (
                        <FeedItem
                            key={event.id}
                            event={event}
                            isLiked={likedEventIds.includes(event.id)}
                            onToggleLike={toggleLike}
                        />
                    ))
                )}
            </div>

            {/* Floating Categories Hint (Optional) */}
            {userInterests.length > 0 && (
                <div className="absolute bottom-20 left-4 z-20 pointer-events-none">
                    <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">
                        Filtres actifs: {userInterests.slice(0, 2).join(', ')}{userInterests.length > 2 ? '...' : ''}
                    </p>
                </div>
            )}
        </div>
    );
};

export default HomePage;
