
import React from 'react';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { mockProjects } from '../../constants';

const StatCard: React.FC<{ title: string; value: number | string; icon: React.ElementType; color: string }> = ({ title, value, icon: Icon, color }) => (
    <div className="bg-dark-card p-6 rounded-lg border border-slate-700/50">
        <div className="flex items-center">
            <div className={`p-3 rounded-md mr-4 ${color}`}>
                <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
                <p className="text-sm text-dark-subtle font-medium">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    </div>
);

const ClientOverview: React.FC = () => {
    const onTrack = mockProjects.filter(p => p.status === 'On Track').length;
    const atRisk = mockProjects.filter(p => p.status === 'At Risk').length;
    const completed = mockProjects.filter(p => p.status === 'Completed').length;

    return (
        <div className="animate-fade-in-up">
            <h1 className="text-3xl font-bold text-white mb-8">Welcome Back, Innovate LLC!</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard title="Projects On Track" value={onTrack} icon={Clock} color="bg-blue-500" />
                <StatCard title="Projects at Risk" value={atRisk} icon={AlertTriangle} color="bg-yellow-500" />
                <StatCard title="Completed Projects" value={completed} icon={CheckCircle} color="bg-green-500" />
            </div>

            <div className="bg-dark-card rounded-lg border border-slate-700/50">
                <h2 className="text-xl font-bold text-white p-6 border-b border-slate-700/50">Recent Activity</h2>
                <ul className="divide-y divide-slate-700/50">
                    {mockProjects.slice(0, 4).map(project => (
                        <li key={project.id} className="p-6 flex justify-between items-center hover:bg-slate-800/20 transition-colors">
                            <div>
                                <p className="font-semibold text-white">{project.name}</p>
                                <p className="text-sm text-dark-subtle">{project.description}</p>
                            </div>
                            <span className="text-xs text-dark-subtle">{project.lastUpdate}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ClientOverview;
