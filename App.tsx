
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';
import RoleSelectionPage from './pages/RoleSelectionPage';
import UserLoginPage from './pages/UserLoginPage';
import UserSignupPage from './pages/UserSignupPage';
import ClientLoginPage from './pages/ClientLoginPage';
import ClientSignupPage from './pages/ClientSignupPage';
import Dashboard from './components/dashboard/Dashboard';
import ClientDashboard from './components/client-dashboard/ClientDashboard';

import { AuthState, Role } from './types';

type View = 
  | 'landing' 
  | 'roleSelection' 
  | 'userLogin' 
  | 'userSignup' 
  | 'clientLogin' 
  | 'clientSignup'
  | 'userDashboard'
  | 'clientDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<View>('landing');
  const [auth, setAuth] = useState<AuthState>({ isAuthenticated: false, role: null });
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const handleGetStarted = () => setView('roleSelection');
  const handleSelectRole = (role: Role) => {
    setSelectedRole(role);
    if (role === 'user') {
      setView('userLogin');
    } else {
      setView('clientLogin');
    }
  };

  const handleBackToLanding = () => setView('landing');
  const handleBackToRoleSelection = () => setView('roleSelection');

  const handleLogin = () => {
    setAuth({ isAuthenticated: true, role: selectedRole });
    if (selectedRole === 'user') {
      setView('userDashboard');
    } else {
      setView('clientDashboard');
    }
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, role: null });
    setView('landing');
  };
  
  const renderContent = () => {
    switch (view) {
      case 'landing':
        return (
          <>
            <Header onGetStarted={handleGetStarted} auth={auth} onLogout={handleLogout} onNavigateToDashboard={() => {
              if (auth.role === 'user') setView('userDashboard');
              if (auth.role === 'client') setView('clientDashboard');
            }} />
            <main>
              <Hero onGetStarted={handleGetStarted} />
              <Features />
              <Testimonials />
              <Pricing />
              <CTA onGetStarted={handleGetStarted} />
            </main>
            <Footer />
          </>
        );
      case 'roleSelection':
        return <RoleSelectionPage onSelectRole={handleSelectRole} onBack={handleBackToLanding} />;
      case 'userLogin':
        return <UserLoginPage onLogin={handleLogin} onSwitchToSignup={() => setView('userSignup')} onBack={handleBackToRoleSelection} />;
      case 'userSignup':
        return <UserSignupPage onSignup={handleLogin} onSwitchToLogin={() => setView('userLogin')} onBack={handleBackToRoleSelection} />;
      case 'clientLogin':
        return <ClientLoginPage onLogin={handleLogin} onSwitchToSignup={() => setView('clientSignup')} onBack={handleBackToRoleSelection} />;
      case 'clientSignup':
        return <ClientSignupPage onSignup={handleLogin} onSwitchToLogin={() => setView('clientLogin')} onBack={handleBackToRoleSelection} />;
      case 'userDashboard':
        return <Dashboard onLogout={handleLogout} />;
      case 'clientDashboard':
        return <ClientDashboard onLogout={handleLogout} />;
      default:
        return <div>Not Found</div>;
    }
  }

  return <div className="bg-dark-bg min-h-screen font-sans">{renderContent()}</div>;
};

export default App;
