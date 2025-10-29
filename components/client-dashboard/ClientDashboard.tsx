
import React, { useState } from 'react';
import ClientSidebar, { ClientDashboardView } from './ClientSidebar';
import ClientHeader from './ClientHeader';
import ClientOverview from './ClientOverview';
import ProjectList from './ProjectList';

interface ClientDashboardProps {
  onLogout: () => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState<ClientDashboardView>('overview');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return <ClientOverview />;
      case 'projects':
        return <ProjectList />;
      case 'settings':
          return <div className="text-white text-3xl font-bold">Settings</div>;
      default:
        return <ClientOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-dark-bg text-dark-text font-sans">
       <div className={`fixed inset-0 z-40 md:static md:z-auto md:block transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <ClientSidebar 
          activeView={activeView}
          setActiveView={(view) => {
            setActiveView(view);
            setSidebarOpen(false);
          }}
          onLogout={onLogout}
        />
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <ClientHeader onLogout={onLogout} isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-y-auto p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default ClientDashboard;
