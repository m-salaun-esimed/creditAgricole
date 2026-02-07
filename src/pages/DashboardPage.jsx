import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Users, Calendar, Activity, TrendingUp } from 'lucide-react';
import { STATS } from '../data/mockData';

const DashboardPage = () => {
    const engagementData = [
        { name: 'Lun', actions: 40, events: 24 },
        { name: 'Mar', actions: 30, events: 13 },
        { name: 'Mer', actions: 20, events: 58 },
        { name: 'Jeu', actions: 27, events: 39 },
        { name: 'Ven', actions: 18, events: 48 },
        { name: 'Sam', actions: 65, events: 85 },
        { name: 'Dim', actions: 50, events: 70 },
    ];

    const categoryData = [
        { name: 'Culture', value: 400, color: '#0ea5e9' },
        { name: 'Social', value: 300, color: '#ec4899' },
        { name: 'Sport', value: 200, color: '#22c55e' },
        { name: 'Entraide', value: 278, color: '#f59e0b' },
    ];

    const StatCard = ({ title, value, icon: Icon, colorClass, trend }) => (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between hover:shadow-md transition-shadow">
            <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                <p className={`text-xs mt-2 font-medium flex items-center ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    <TrendingUp size={12} className="mr-1" />
                    {trend > 0 ? '+' : ''}{trend}% vs mois dernier
                </p>
            </div>
            <div className={`p-3 rounded-xl ${colorClass}`}>
                <Icon size={24} />
            </div>
        </div>
    );

    return (
        <div className="space-y-6 pb-20 md:pb-0">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord Social</h1>
                    <p className="text-gray-600">Mesure de l'impact et du lien social sur le territoire.</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 shadow-sm">
                    📍 Quartier : <span className="text-gray-900 font-bold">Marais, Paris</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Citoyens Actifs"
                    value={STATS.activeUsers}
                    icon={Users}
                    colorClass="bg-blue-100 text-blue-600"
                    trend={12}
                />
                <StatCard
                    title="Rencontres Créées"
                    value={STATS.connectionsMade}
                    icon={Activity}
                    colorClass="bg-pink-100 text-pink-600"
                    trend={24}
                />
                <StatCard
                    title="Événements"
                    value={STATS.eventsThisMonth}
                    icon={Calendar}
                    colorClass="bg-green-100 text-green-600"
                    trend={8}
                />
                <StatCard
                    title="Taux d'engagement"
                    value="45%"
                    icon={TrendingUp}
                    colorClass="bg-orange-100 text-orange-600"
                    trend={-2}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Évolution des interactions</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={engagementData}>
                                <defs>
                                    <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="events" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorEvents)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Thématiques Populaires</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 14 }} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px' }} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
