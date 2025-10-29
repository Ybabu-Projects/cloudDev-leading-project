import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ClientManagement from './ClientManagement';
import UserManagement from './UserManagement';

type DashboardView = 'clients' | 'users';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState<DashboardView>('clients');

  const renderContent = () => {
    switch (activeView) {
      case 'clients':
        return <ClientManagement />;
      case 'users':
        return <UserManagement />;
      default:
        return <ClientManagement />;
    }
  };

  return (
    <div className="flex h-screen bg-dark-bg text-dark-text font-sans">
      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        onLogout={onLogout}
      />
      <main className="flex-1 overflow-y-auto p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;