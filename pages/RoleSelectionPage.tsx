import React from 'react';
import { Cloud, User, Briefcase, ArrowLeft } from 'lucide-react';
import { Role } from '../types';

interface RoleSelectionPageProps {
    onSelectRole: (role: Role) => void;
    onBack: () => void;
}

const RoleCard: React.FC<{
    icon: React.ElementType;
    title: string;
    description: string;
    onClick: () => void;
}> = ({ icon: Icon, title, description, onClick }) => (
    <button
        onClick={onClick}
        className="bg-dark-card border border-slate-700/50 rounded-lg p-8 w-full text-left hover:border-brand-primary hover:-translate-y-1 transition-all duration-300"
    >
        <div className="flex items-center mb-4">
            <Icon className="h-8 w-8 text-brand-primary mr-4" />
            <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-dark-subtle">{description}</p>
    </button>
);

const RoleSelectionPage: React.FC<RoleSelectionPageProps> = ({ onSelectRole, onBack }) => {
    return (
        <div className="min-h-screen bg-dark-bg flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-2xl">
                 <div className="flex justify-center items-center space-x-2 mb-8">
                    <Cloud className="h-10 w-10 text-brand-primary" />
                    <span className="text-3xl font-bold text-white">CloudDev Pro</span>
                </div>
                <div className="bg-dark-bg p-8 rounded-lg animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-white text-center mb-2">Join as a...</h2>
                    <p className="text-center text-dark-subtle mb-8">Select your role to get started.</p>
                    <div className="space-y-6">
                        <RoleCard
                            icon={User}
                            title="User"
                            description="For admins, developers, and team members managing the platform."
                            onClick={() => onSelectRole('user')}
                        />
                        <RoleCard
                            icon={Briefcase}
                            title="Client"
                            description="For customers accessing their dedicated client portal and services."
                            onClick={() => onSelectRole('client')}
                        />
                    </div>
                     <div className="text-center mt-8">
                        <button onClick={onBack} className="text-sm text-dark-subtle hover:text-brand-primary transition-colors flex items-center justify-center mx-auto">
                           <ArrowLeft size={14} className="mr-2" />
                           Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoleSelectionPage;
