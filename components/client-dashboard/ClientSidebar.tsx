
import React from 'react';
import { Cloud, LayoutDashboard, FileText, Settings, LogOut } from 'lucide-react';

export type ClientDashboardView = 'overview' | 'projects' | 'settings';

interface ClientSidebarProps {
    activeView: ClientDashboardView;
    setActiveView: (view: ClientDashboardView) => void;
    onLogout: () => void;
}

const NavItem: React.FC<{
    icon: React.ElementType;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => {
    const activeClasses = 'bg-brand-primary/20 text-brand-primary';
    const inactiveClasses = 'text-dark-subtle hover:bg-dark-card hover:text-dark-text';

    return (
        <button onClick={onClick} className={`flex items-center w-full px-4 py-3 rounded-md transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}>
            <Icon size={20} className="mr-3" />
            <span className="font-medium">{label}</span>
        </button>
    )
}

const ClientSidebar: React.FC<ClientSidebarProps> = ({ activeView, setActiveView, onLogout }) => {
    return (
        <aside className="w-64 bg-dark-bg border-r border-slate-800 flex flex-col p-4 h-full">
            <div className="flex items-center space-x-2 px-4 py-2 mb-8">
                <Cloud className="h-8 w-8 text-brand-primary" />
                <span className="text-xl font-bold text-white">Client Portal</span>
            </div>

            <nav className="flex flex-col space-y-2">
                <NavItem 
                    icon={LayoutDashboard} 
                    label="Overview" 
                    isActive={activeView === 'overview'} 
                    onClick={() => setActiveView('overview')} 
                />
                <NavItem 
                    icon={FileText} 
                    label="Projects" 
                    isActive={activeView === 'projects'} 
                    onClick={() => setActiveView('projects')} 
                />
                 <NavItem 
                    icon={Settings} 
                    label="Settings" 
                    isActive={activeView === 'settings'} 
                    onClick={() => setActiveView('settings')} 
                />
            </nav>

            <div className="mt-auto">
                <NavItem 
                    icon={LogOut} 
                    label="Logout" 
                    isActive={false}
                    onClick={onLogout} 
                />
            </div>
        </aside>
    );
};

export default ClientSidebar;
