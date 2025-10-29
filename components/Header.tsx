import React, { useState } from 'react';
import { Cloud, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { navLinks } from '../constants';
import Button from './Button';
import { AuthState } from '../types';

interface HeaderProps {
  onGetStarted: () => void;
  auth: AuthState;
  onLogout: () => void;
  onNavigateToDashboard: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGetStarted, auth, onLogout, onNavigateToDashboard }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-sm border-b border-slate-700/50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cloud className="h-8 w-8 text-brand-primary" />
            <span className="text-xl font-bold text-white">CloudDev Pro</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="text-dark-subtle hover:text-brand-primary transition-colors duration-300">
                {link.title}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {auth.isAuthenticated ? (
              <>
                <Button onClick={onNavigateToDashboard} variant="secondary">
                  <LayoutDashboard size={16} className="mr-2" />
                  Dashboard
                </Button>
                <button onClick={onLogout} className="p-2 text-dark-subtle hover:text-brand-primary transition-colors" title="Logout">
                  <LogOut size={20} />
                </button>
              </>
            ) : (
               <Button onClick={onGetStarted}>Get Started</Button>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden mt-4 ${isOpen ? 'block' : 'hidden'}`}>
          <div className="flex flex-col items-center space-y-4 pt-4 border-t border-slate-700">
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                onClick={() => setIsOpen(false)}
                className="text-dark-subtle hover:text-brand-primary transition-colors duration-300 w-full text-center py-2"
              >
                {link.title}
              </a>
            ))}
             {auth.isAuthenticated ? (
                <div className="w-full flex flex-col space-y-2">
                  <Button className="w-full" onClick={onNavigateToDashboard}>Dashboard</Button>
                  <Button className="w-full" variant="secondary" onClick={onLogout}>Logout</Button>
                </div>
            ) : (
                <Button className="w-full" onClick={onGetStarted}>Get Started</Button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;