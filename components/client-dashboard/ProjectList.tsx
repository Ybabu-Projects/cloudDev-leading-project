
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { mockProjects } from '../../constants';
import { Project } from '../../types';
import Button from '../Button';
import AddProjectModal from './AddProjectModal';

const statusColors: { [key in Project['status']]: string } = {
  'On Track': 'bg-blue-500/20 text-blue-400',
  'At Risk': 'bg-yellow-500/20 text-yellow-400',
  Completed: 'bg-green-500/20 text-green-400',
};

const ProjectList: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddProject = (newProject: Omit<Project, 'id' | 'lastUpdate'>) => {
    const projectToAdd: Project = {
      ...newProject,
      id: `proj-${Date.now()}`,
      lastUpdate: 'Just now',
    };
    setProjects([projectToAdd, ...projects]);
    setIsModalOpen(false);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Projects</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={16} className="mr-2" />
          Add Project
        </Button>
      </div>

      <div className="bg-dark-card rounded-lg border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="p-4 font-semibold text-dark-subtle">Project Name</th>
                <th className="p-4 font-semibold text-dark-subtle">Description</th>
                <th className="p-4 font-semibold text-dark-subtle">Status</th>
                <th className="p-4 font-semibold text-dark-subtle">Last Update</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-t border-slate-700/50 hover:bg-slate-800/20 transition-colors duration-200">
                  <td className="p-4 text-white font-medium">{project.name}</td>
                  <td className="p-4 text-dark-text max-w-sm truncate" title={project.description}>{project.description}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[project.status]}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="p-4 text-dark-text">{project.lastUpdate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <AddProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProject={handleAddProject}
      />
    </div>
  );
};

export default ProjectList;
