import React, { useState } from 'react';
import * as Avatar from '@radix-ui/react-avatar';
import { Heart, MessageCircle, Share2, MapPin, Calendar, Info, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ShareModal from '../UI/ShareModal';

const FeedItem = ({ event, isLiked, onToggleLike }) => {
    const navigate = useNavigate();
    // const [isLiked, setIsLiked] = useState(false); // Removed local state
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50) + 10); // Keep mock count for now, visually updated by prop
    const [showShareModal, setShowShareModal] = useState(false);

    const handleLike = (e) => {
        e.stopPropagation();
        onToggleLike(event.id);
        setLikeCount(prev => !isLiked ? prev + 1 : prev - 1); // Optimistic visual update
    };

    const handleShare = (e) => {
        e.stopPropagation();
        setShowShareModal(true);
    };

    return (
        <div className="relative w-full h-screen snap-start shrink-0 bg-black">
            <ShareModal
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                eventUrl={`${window.location.origin}/event/${event.id}`}
                eventTitle={event.title}
            />

            {/* Background Image */}
            <img
                src={event.image}
                alt={event.title}
                className="absolute inset-0 w-full h-full object-cover opacity-90"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90" />

            {/* Right Sidebar Interaction */}
            <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-20">
                {/* Author Avatar */}
                <div className="relative mb-4">
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img src={`https://ui-avatars.com/api/?name=${event.author}&background=random`} alt={event.author} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white text-[10px] px-1.5 rounded-full font-bold">
                        +
                    </div>
                </div>

                {/* Like */}
                <div className="flex flex-col items-center gap-1">
                    <button
                        onClick={handleLike}
                        className={`p-2 rounded-full bg-black/20 backdrop-blur-sm transition-transform active:scale-75 ${isLiked ? 'text-red-500' : 'text-white'}`}
                    >
                        <Heart size={32} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                    <span className="text-white text-xs font-semibold">{likeCount}</span>
                </div>

                {/* Comment (Mock) */}
                <div className="flex flex-col items-center gap-1">
                    <button className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-white">
                        <MessageCircle size={30} />
                    </button>
                    <span className="text-white text-xs font-semibold">{Math.floor(Math.random() * 20)}</span>
                </div>

                {/* Share */}
                <div className="flex flex-col items-center gap-1">
                    <button onClick={handleShare} className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-white transition-transform active:scale-90">
                        <Share2 size={30} />
                    </button>
                    <span className="text-white text-xs font-semibold">Partager</span>
                </div>
            </div>

            {/* Bottom Content Info */}
            <div
                className="absolute bottom-0 left-0 right-0 p-5 pb-24 z-10 bg-gradient-to-t from-black/80 to-transparent cursor-pointer"
                onClick={() => navigate(`/event/${event.id}`)}
            >
                {/* Social Context Badge */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="flex -space-x-2">
                        <img className="w-5 h-5 rounded-full border border-white" src={`https://ui-avatars.com/api/?name=${event.author.charAt(0)}&background=random`} alt="User" />
                        <img className="w-5 h-5 rounded-full border border-white" src={`https://ui-avatars.com/api/?name=User&background=random`} alt="User" />
                    </div>
                    <span className="text-white/90 text-xs font-medium">
                        <span className="font-bold">{event.attendees ? event.attendees : Math.floor(Math.random() * 34) + 12} participants</span>
                    </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                    <span className="bg-primary-500 text-white px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide">
                        {event.category}
                    </span>
                    <div className="flex items-center bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded text-xs font-medium border border-white/20">
                        <Calendar size={12} className="mr-1" />
                        {new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                    </div>
                    <div className="flex items-center text-gray-300 text-xs ml-auto">
                        <MapPin size={12} className="mr-1" />
                        {event.distance && (
                            <span>{event.distance} km</span>
                        )}
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-2 leading-tight pr-16 drop-shadow-lg">{event.title}</h2>

                <p className="text-gray-200 text-sm line-clamp-2 mb-3 pr-12 opacity-90">
                    {event.description}
                </p>

                <div className="flex items-center gap-2 text-primary-300 font-medium text-sm animate-pulse">
                    <span>Voir les détails</span>
                    <ChevronRight size={16} />
                </div>
            </div>
        </div>
    );
};

export default FeedItem;
