
import React from 'react';
import { Bell, Menu, X } from 'lucide-react';

interface ClientHeaderProps {
    onLogout: () => void;
    isSidebarOpen: boolean;
    setSidebarOpen: (isOpen: boolean) => void;
}

const ClientHeader: React.FC<ClientHeaderProps> = ({ onLogout, isSidebarOpen, setSidebarOpen }) => {
    return (
        <header className="bg-dark-card border-b border-slate-700/50 p-4 flex justify-between items-center md:hidden">
             <div className="flex items-center">
                <button 
                    onClick={() => setSidebarOpen(!isSidebarOpen)}
                    className="text-dark-subtle mr-4"
                >
                    {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <h1 className="text-xl font-bold text-white">Client Portal</h1>
            </div>

            <div className="flex items-center space-x-4">
                <button className="text-dark-subtle relative">
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                </button>
                <img src="https://i.pravatar.cc/150?img=2" alt="Client" className="h-8 w-8 rounded-full" />
            </div>
        </header>
    );
};

export default ClientHeader;
