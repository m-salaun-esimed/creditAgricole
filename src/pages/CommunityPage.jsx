import React, { useState } from 'react';
import { EVENTS, NEEDS } from '../data/mockData';
import { Heart, MessageCircle, Share2, Calendar, MapPin, ThumbsUp } from 'lucide-react';

const CommunityPage = () => {
    const [activeTab, setActiveTab] = useState('all');

    // Combine and sort by date/relevance (mock logic)
    const items = [
        ...EVENTS.map(e => ({ ...e, type: 'event', likes: 12 })),
        ...NEEDS.map(n => ({ ...n, type: 'need', likes: 4 }))
    ].filter(item => activeTab === 'all' || item.type === activeTab);

    return (
        <div className="pb-20 md:pb-0">
            <header className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Communauté</h1>
                <p className="text-gray-600">Découvrez ce qui se passe autour de vous.</p>

                <div className="flex gap-4 mt-6 border-b border-gray-200">
                    <button
                        className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'all' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('all')}
                    >
                        Tout
                    </button>
                    <button
                        className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'event' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('event')}
                    >
                        Événements
                    </button>
                    <button
                        className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'need' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('need')}
                    >
                        Besoins locaux
                    </button>
                </div>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                    <div key={`${item.type}-${item.id}`} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
                        <div className={`h-2 w-full ${item.type === 'event' ? 'bg-green-500' : 'bg-orange-500'}`} />
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-3">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide ${item.type === 'event' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                    {item.category}
                                </span>
                                <span className="text-xs text-gray-400">Il y a 2h</span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>

                            <div className="space-y-2 text-sm text-gray-500 mb-4">
                                {item.type === 'event' && (
                                    <div className="flex items-center">
                                        <Calendar size={16} className="mr-2 text-gray-400" />
                                        <span>{new Date(item.date).toLocaleDateString()}</span>
                                    </div>
                                )}
                                <div className="flex items-center">
                                    <MapPin size={16} className="mr-2 text-gray-400" />
                                    <span>2.5 km • {item.type === 'event' ? 'Lieu public' : 'Quartier Marais'}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                <div className="flex items-center gap-1">
                                    <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                        {item.author.charAt(0)}
                                    </div>
                                    <span className="text-xs text-gray-600 font-medium ml-1">{item.author}</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button className="flex items-center text-gray-400 hover:text-secondary-500 transition-colors">
                                        <ThumbsUp size={18} className="mr-1" />
                                        <span className="text-xs font-medium">{item.likes}</span>
                                    </button>
                                    <button className="text-gray-400 hover:text-primary-600 transition-colors">
                                        <MessageCircle size={18} />
                                    </button>
                                    <button className="text-gray-400 hover:text-gray-600 transition-colors">
                                        <Share2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommunityPage;
