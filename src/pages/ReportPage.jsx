import React, { useState } from 'react';
import { Send, MapPin, AlertCircle, Sparkles, Calendar } from 'lucide-react';

const ReportPage = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        category: '',
        description: '',
        location: '',
        date: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(2);
        // Mock submission - user would proceed to step 2 (AI suggestion)
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Signaler un besoin local</h1>
                <p className="text-gray-600">Transformez un besoin citoyen en action collective.</p>
            </div>

            {step === 1 && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8 animate-in slide-in-from-bottom-5 duration-500">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                De quoi s'agit-il ?
                            </label>
                            <select
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50 hover:bg-white"
                                required
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="">Sélectionnez une catégorie...</option>
                                <option value="entraide">Entraide & Services</option>
                                <option value="environnement">Environnement & Propreté</option>
                                <option value="culture">Culture & Animation</option>
                                <option value="social">Lien Social & Isolement</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Description du besoin
                            </label>
                            <textarea
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50 hover:bg-white min-h-[120px]"
                                placeholder="Décrivez la situation ou votre idée..."
                                required
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Localisation
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50 hover:bg-white"
                                    placeholder="Adresse ou quartier concerné"
                                    required
                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Date souhaitée
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type="date"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-gray-50 hover:bg-white text-gray-600"
                                    required
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                        >
                            <span>Continuer</span>
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            )}

            {step === 2 && (
                <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl shadow-lg border border-primary-100 p-6 md:p-8 animate-in zoom-in-95 duration-500 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-600 mb-6">
                        <Sparkles size={32} />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Proposition de Cléa</h2>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        Basé sur votre signalement, voici une suggestion pour transformer ce besoin en lien social :
                    </p>

                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-left mb-8 mx-auto max-w-md">
                        <h3 className="font-bold text-lg text-primary-700 mb-2">Atelier "Café Bricolage"</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Organisez un après-midi où les voisins s'entraident pour les petites réparations. Cela répond au besoin d'outillage et crée des échanges intergénérationnels.
                        </p>
                        <div className="flex gap-2 text-xs font-semibold text-gray-500">
                            <span className="bg-gray-100 px-2 py-1 rounded">👥 5-10 personnes</span>
                            <span className="bg-gray-100 px-2 py-1 rounded">⏱️ 2h00</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <button
                            onClick={() => alert("Initiative créée et partagée !")}
                            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-colors"
                        >
                            Publier l'initiative
                        </button>
                        <button
                            onClick={() => setStep(1)}
                            className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-200 transition-colors"
                        >
                            Modifier
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportPage;
