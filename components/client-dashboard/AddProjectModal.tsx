
import React, { useState } from 'react';
import Modal from '../Modal';
import Button from '../Button';
import { Project } from '../../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Omit<Project, 'id' | 'lastUpdate'>) => void;
}

const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onAddProject }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Project['status']>('On Track');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && description) {
      onAddProject({ name, description, status });
      // Reset form
      setName('');
      setDescription('');
      setStatus('On Track');
    }
  };

  return (
    <Modal title="Add New Project" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-dark-subtle mb-2">Project Name</label>
          <input
            type="text"
            id="projectName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
            required
          />
        </div>
        <div>
          <label htmlFor="projectDescription" className="block text-sm font-medium text-dark-subtle mb-2">Description</label>
          <textarea
            id="projectDescription"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
            required
          ></textarea>
        </div>
        <div>
          <label htmlFor="projectStatus" className="block text-sm font-medium text-dark-subtle mb-2">Status</label>
          <select
            id="projectStatus"
            value={status}
            onChange={(e) => setStatus(e.target.value as Project['status'])}
            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
          >
            <option>On Track</option>
            <option>At Risk</option>
            <option>Completed</option>
          </select>
        </div>
        <div className="flex justify-end pt-4 space-x-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Add Project</Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddProjectModal;
