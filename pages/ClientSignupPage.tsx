import React from 'react';
import { Cloud, UserPlus, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

interface ClientSignupPageProps {
    onSignup: () => void;
    onSwitchToLogin: () => void;
    onBack: () => void;
}

const ClientSignupPage: React.FC<ClientSignupPageProps> = ({ onSignup, onSwitchToLogin, onBack }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSignup();
    };

    return (
        <div className="min-h-screen bg-dark-bg flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-md">
                <div className="flex justify-center items-center space-x-2 mb-8">
                    <Cloud className="h-10 w-10 text-brand-primary" />
                    <span className="text-3xl font-bold text-white">Client Portal</span>
                </div>
                <div className="bg-dark-card border border-slate-700/50 rounded-lg p-8 shadow-2xl animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-white text-center mb-6">Create Client Account</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                         <div>
                            <label htmlFor="name" className="block text-sm font-medium text-dark-subtle mb-2">Company Name</label>
                            <input type="text" id="name" className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required placeholder="Your Company" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-dark-subtle mb-2">Work Email</label>
                            <input type="email" id="email" className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required placeholder="you@company.com" />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-dark-subtle mb-2">Password</label>
                            <input type="password" id="password" className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required placeholder="••••••••" />
                        </div>
                        <Button type="submit" className="w-full" size="lg">
                            <UserPlus size={16} className="mr-2" />
                            Sign Up
                        </Button>
                    </form>
                    <p className="text-center text-sm text-dark-subtle mt-6">
                        Already have an account?{' '}
                        <button onClick={onSwitchToLogin} className="font-medium text-brand-primary hover:underline">
                            Log in
                        </button>
                    </p>
                </div>
                 <div className="text-center mt-6">
                    <button onClick={onBack} className="text-sm text-dark-subtle hover:text-brand-primary transition-colors flex items-center justify-center mx-auto">
                        <ArrowLeft size={14} className="mr-2" />
                        Back to role selection
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ClientSignupPage;