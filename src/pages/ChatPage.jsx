import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MapPin, Calendar, ArrowRight } from 'lucide-react';

const ChatPage = () => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Bonjour ! Je suis Cléa, votre assistante de lien social. Je peux vous aider à trouver des événements, des bénévoles ou des activités dans votre quartier. Que cherchez-vous aujourd\'hui ?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), type: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Mock response logic
        setTimeout(() => {
            let botResponse = { id: Date.now() + 1, type: 'bot', text: '' };

            if (input.toLowerCase().includes('jardin') || input.toLowerCase().includes('nature')) {
                botResponse.text = "J'ai trouvé une initiative super pour vous ! L'association Verte organise des plantations ce samedi au Jardin Partagé. Ça vous intéresse ?";
                botResponse.action = { type: 'event', id: 1, title: "Jardin Partagé", date: "Samedi 14h" };
            } else if (input.toLowerCase().includes('aide') || input.toLowerCase().includes('bricolage')) {
                botResponse.text = "C'est noté. Il y a un atelier de réparation vélo qui cherche des coups de main, ou un voisin qui a besoin d'aide pour un déménagement. Que préférez-vous ?";
            } else {
                botResponse.text = "D'accord ! Je regarde ce qui se passe autour de vous... Pourriez-vous préciser si vous cherchez plutôt du loisir, de l'entraide ou des rencontres culturelles ?";
            }

            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-primary-600 p-4 flex items-center shadow-sm">
                <div className="bg-white/20 p-2 rounded-full mr-3">
                    <Bot className="text-white" size={24} />
                </div>
                <div>
                    <h2 className="text-white font-bold text-lg">Cléa</h2>
                    <p className="text-primary-100 text-xs flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                        En ligne - Quartier Marais
                    </p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm ${msg.type === 'user'
                                ? 'bg-primary-600 text-white rounded-br-none'
                                : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                            }`}>
                            <p className="leading-relaxed text-sm md:text-base">{msg.text}</p>

                            {msg.action && (
                                <div className="mt-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="bg-green-100 p-2 rounded-lg text-green-600">
                                            <Calendar size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">{msg.action.title}</p>
                                            <p className="text-xs text-gray-500">{msg.action.date}</p>
                                        </div>
                                    </div>
                                    <button className="w-full bg-white border border-gray-200 text-primary-600 font-medium text-xs py-2 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-1 transition-colors">
                                        Voir les détails <ArrowRight size={14} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-white text-gray-400 border border-gray-100 rounded-2xl rounded-bl-none p-4 shadow-sm">
                            <div className="flex space-x-1.5">
                                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Écrivez votre besoin ou question..."
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-sm md:text-base"
                />
                <button
                    type="submit"
                    disabled={!input.trim()}
                    className="bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors shadow-sm"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

export default ChatPage;
