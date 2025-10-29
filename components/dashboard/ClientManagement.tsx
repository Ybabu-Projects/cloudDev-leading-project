import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { mockClients } from '../../constants';
import Button from '../Button';
import { Client } from '../../types';
import Modal from '../Modal';

const statusColors: { [key in Client['status']]: string } = {
  Active: 'bg-green-500/20 text-green-400',
  Pending: 'bg-yellow-500/20 text-yellow-400',
  Inactive: 'bg-red-500/20 text-red-400',
};

const ClientManagement: React.FC = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', email: '', status: 'Active' as Client['status'] });

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (newClient.name && newClient.email) {
      setClients([...clients, { ...newClient, id: `cli-${Date.now()}` }]);
      setIsModalOpen(false);
      setNewClient({ name: '', email: '', status: 'Active' });
    }
  };
  
  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Client Management</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={16} className="mr-2" />
          Add Client
        </Button>
      </div>

      <div className="bg-dark-card rounded-lg border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="p-4 font-semibold text-dark-subtle">Client Name</th>
                <th className="p-4 font-semibold text-dark-subtle">Email</th>
                <th className="p-4 font-semibold text-dark-subtle">Status</th>
                <th className="p-4 font-semibold text-dark-subtle text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-t border-slate-700/50 hover:bg-slate-800/20 transition-colors duration-200">
                  <td className="p-4 text-white font-medium">{client.name}</td>
                  <td className="p-4 text-dark-text">{client.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[client.status]}`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end space-x-3">
                      <button className="text-dark-subtle hover:text-brand-primary transition-colors duration-200"><Pencil size={18} /></button>
                      <button className="text-dark-subtle hover:text-red-500 transition-colors duration-200"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <Modal title="Add New Client" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <form onSubmit={handleAddClient} className="space-y-4">
          <div>
            <label htmlFor="clientName" className="block text-sm font-medium text-dark-subtle mb-2">Client Name</label>
            <input type="text" id="clientName" value={newClient.name} onChange={(e) => setNewClient({...newClient, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required />
          </div>
          <div>
            <label htmlFor="clientEmail" className="block text-sm font-medium text-dark-subtle mb-2">Email</label>
            <input type="email" id="clientEmail" value={newClient.email} onChange={(e) => setNewClient({...newClient, email: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required />
          </div>
          <div>
            <label htmlFor="clientStatus" className="block text-sm font-medium text-dark-subtle mb-2">Status</label>
            <select id="clientStatus" value={newClient.status} onChange={(e) => setNewClient({...newClient, status: e.target.value as Client['status']})} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary">
              <option>Active</option>
              <option>Pending</option>
              <option>Inactive</option>
            </select>
          </div>
          <div className="flex justify-end pt-4 space-x-3">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Add Client</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ClientManagement;
