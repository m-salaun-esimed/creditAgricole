import React, { useState } from 'react';
import { X, Link, Mail, MessageCircle } from 'lucide-react';
import Toast from './Toast';

const ShareModal = ({ isOpen, onClose, eventUrl, eventTitle }) => {
    const [showToast, setShowToast] = useState(false);

    if (!isOpen) return null;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(eventUrl).then(() => {
            setShowToast(true);
            setTimeout(() => {
                setShowToast(false);
                onClose();
            }, 1500);
        });
    };

    const handleWhatsApp = () => {
        const text = encodeURIComponent(`Regarde cet événement sur CLÉA : ${eventTitle} \n${eventUrl}`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
        onClose();
    };

    const handleEmail = () => {
        const subject = encodeURIComponent(`Événement CLÉA : ${eventTitle}`);
        const body = encodeURIComponent(`J'ai trouvé cet événement intéressant sur CLÉA : ${eventTitle}\n\nLien : ${eventUrl}`);
        window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden transform transition-all scale-100">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-900">Partager</h3>
                        <button
                            onClick={onClose}
                            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <X size={20} className="text-gray-600" />
                        </button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <button
                            onClick={handleWhatsApp}
                            className="flex flex-col items-center gap-3 group"
                        >
                            <div className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center text-white shadow-lg group-active:scale-95 transition-transform">
                                <MessageCircle size={28} />
                            </div>
                            <span className="text-xs font-medium text-gray-600">WhatsApp</span>
                        </button>

                        <button
                            onClick={handleEmail}
                            className="flex flex-col items-center gap-3 group"
                        >
                            <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg group-active:scale-95 transition-transform">
                                <Mail size={28} />
                            </div>
                            <span className="text-xs font-medium text-gray-600">Email</span>
                        </button>

                        <button
                            onClick={handleCopyLink}
                            className="flex flex-col items-center gap-3 group"
                        >
                            <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center text-white shadow-lg group-active:scale-95 transition-transform">
                                <Link size={28} />
                            </div>
                            <span className="text-xs font-medium text-gray-600">Copier</span>
                        </button>
                    </div>
                </div>

                <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                    <p className="text-xs text-center text-gray-400">
                        Partagez avec vos amis pour plus d'impact ! 🌍
                    </p>
                </div>
            </div>

            <Toast show={showToast} message="Lien copié dans le presse-papier !" onClose={() => setShowToast(false)} />
        </div>
    );
};

export default ShareModal;
