import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Map, Users, PlusCircle, BarChart2, MessageCircle, User } from 'lucide-react';
import clsx from 'clsx';

const Navbar = () => {
    const navItems = [
        { to: "/feed", icon: Map, label: "Découvrir" },
        { to: "/feed/community", icon: Users, label: "Communauté" },
        { to: "/feed/report", icon: PlusCircle, label: "Collaboration", highlight: true },
        { to: "/feed/profile", icon: User, label: "Profil" }, // Changed from Dashboard to Profile
        { to: "/feed/chat", icon: MessageCircle, label: "Cléa" },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 pb-safe md:top-0 md:bottom-auto md:h-16 md:py-0 md:border-t-0 md:border-b z-50 shadow-lg md:shadow-md">
            <div className="container mx-auto h-full px-4 flex justify-between items-center md:justify-start md:gap-8">
                <div className="hidden md:flex items-center text-primary-600 font-bold text-2xl mr-8">
                    <span>CLÉA</span>
                </div>

                <div className="flex w-full justify-between md:justify-start md:gap-6">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) => clsx(
                                "flex flex-col items-center justify-center w-full md:w-auto md:flex-row md:gap-2 md:px-4 md:py-2 rounded-lg transition-all duration-200",
                                item.highlight
                                    ? "text-secondary-500 hover:bg-secondary-50"
                                    : isActive
                                        ? "text-primary-600 bg-primary-50 font-medium"
                                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                            )}
                        >
                            <item.icon size={24} className={clsx(item.highlight && "text-secondary-500", !item.highlight && "mb-1 md:mb-0")} />
                            <span className="text-xs md:text-sm">{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </div>
        </nav>
    );
};

const AppLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 font-sans pb-20 md:pb-0 md:pt-16">
            <Navbar />
            <main className="flex-1 container mx-auto p-4 md:p-6 w-full max-w-7xl animate-in fade-in duration-500">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
