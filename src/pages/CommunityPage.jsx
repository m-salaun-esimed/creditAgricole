import React, { useState } from 'react';
import { FOUNDATION_ACTIONS } from '../data/foundationActions';
import { NEEDS } from '../data/mockData';
import { MapPin, Building2, Trophy, HeartHandshake, Calendar, MessageCircle, Share2, ChevronRight } from 'lucide-react';

const CommunityPage = () => {
    const [activeTab, setActiveTab] = useState('past_events'); // 'past_events' or 'needs'
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Extract all unique categories for the filter
    const categories = ['All', ...FOUNDATION_ACTIONS.categories.map(c => c.categorie)];

    // Filter Foundation Actions based on selected category
    const filteredActions = selectedCategory === 'All'
        ? FOUNDATION_ACTIONS.categories
        : FOUNDATION_ACTIONS.categories.filter(c => c.categorie === selectedCategory);

    return (
        <div className="pb-24 md:pb-0 bg-gray-50 min-h-screen">
            <header className="bg-white text-gray-900 p-6 shadow-sm rounded-b-[2rem] border-b border-gray-100">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">Communauté</h1>
                <p className="text-gray-500 text-sm md:text-base">
                    Découvrez les initiatives locales et les besoins de votre territoire.
                </p>
            </header>

            {/* Main Navigation Tabs */}
            <div className="px-4 -mt-6 mb-8 relative z-10">
                <div className="bg-gray-100 rounded-xl p-1 flex shadow-inner">
                    <button
                        className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === 'past_events' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('past_events')}
                    >
                        Événements passés
                    </button>
                    <button
                        className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === 'needs' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('needs')}
                    >
                        Besoins locaux
                    </button>
                </div>
            </div>

            <div className="px-4 md:px-6 max-w-5xl mx-auto min-h-[50vh]">

                {/* PAST EVENTS VIEW */}
                {activeTab === 'past_events' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Category Filter */}
                        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedCategory === cat
                                        ? 'bg-primary-600 text-white shadow-md scale-105'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Actions List */}
                        <div className="space-y-10">
                            {filteredActions.map((cat, index) => (
                                <section key={index}>
                                    {selectedCategory === 'All' && (
                                        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2 border-b-2 border-primary-500 pb-2 w-max pr-4">
                                            {cat.categorie}
                                        </h2>
                                    )}

                                    <div className="grid gap-4 md:grid-cols-2">
                                        {cat.actions.map((action, i) => (
                                            <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                                                {/* Accent Bar */}
                                                <div className={`absolute top-0 left-0 bottom-0 w-1 ${action.type.includes('AAP') ? 'bg-orange-400' : 'bg-green-500'}`} />

                                                <div className="pl-3">
                                                    {/* Header: Type & Prix */}
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${action.type.includes('AAP') ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                                                            {action.type}
                                                        </span>
                                                        {action.prix && (
                                                            <div className="flex items-center gap-1 text-yellow-600 text-xs font-bold bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-100">
                                                                <Trophy size={12} />
                                                                {action.prix}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <h3 className="text-gray-900 font-bold mb-1 leading-tight group-hover:text-primary-700 transition-colors">
                                                        {action.projet}
                                                    </h3>
                                                    <div className="flex items-center gap-1.5 text-sm text-gray-600 font-medium mb-3">
                                                        <HeartHandshake size={14} className="text-primary-500" />
                                                        {action.organisme}
                                                    </div>

                                                    {/* Footer Infos */}
                                                    <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-gray-500 mt-auto pt-3 border-t border-gray-50">
                                                        <div className="flex items-center gap-1">
                                                            <MapPin size={12} />
                                                            {action.lieu} ({action.departement})
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <Building2 size={12} />
                                                            {action.caisse_locale}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>
                )}

                {/* NEEDS VIEW */}
                {activeTab === 'needs' && (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {NEEDS.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
                                <div className="h-2 w-full bg-orange-500" />
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-3">
                                        <span className="bg-orange-100 text-orange-700 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide">
                                            {item.category}
                                        </span>
                                        <span className="text-xs text-gray-400">Il y a 2h</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>

                                    <div className="space-y-2 text-sm text-gray-500 mb-4">
                                        <div className="flex items-center">
                                            <Calendar size={16} className="mr-2 text-gray-400" />
                                            <span>{item.date}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <MapPin size={16} className="mr-2 text-gray-400" />
                                            <span>1.2 km • Toulon</span>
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
                )}

            </div>

            <div className="text-center py-8 text-gray-400 text-xs text-balance px-10">
                Engagements sociétaux du Crédit Agricole Provence Côte d'Azur.
            </div>
        </div>
    );
};

export default CommunityPage;
