import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { mockUsers } from '../../constants';
import Button from '../Button';
import { User } from '../../types';
import Modal from '../Modal';

const roleColors: { [key in User['role']]: string } = {
  Admin: 'text-red-400',
  Developer: 'text-cyan-400',
  Viewer: 'text-purple-400',
};

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Developer' as User['role'] });

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUser.name && newUser.email) {
      setUsers([...users, { ...newUser, id: `usr-${Date.now()}`, lastLogin: 'Just now' }]);
      setIsModalOpen(false);
      setNewUser({ name: '', email: '', role: 'Developer' });
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">User Management</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={16} className="mr-2" />
          Add User
        </Button>
      </div>

      <div className="bg-dark-card rounded-lg border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="p-4 font-semibold text-dark-subtle">User Name</th>
                <th className="p-4 font-semibold text-dark-subtle">Email</th>
                <th className="p-4 font-semibold text-dark-subtle">Role</th>
                <th className="p-4 font-semibold text-dark-subtle">Last Login</th>
                <th className="p-4 font-semibold text-dark-subtle text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t border-slate-700/50 hover:bg-slate-800/20 transition-colors duration-200">
                  <td className="p-4 text-white font-medium">{user.name}</td>
                  <td className="p-4 text-dark-text">{user.email}</td>
                  <td className="p-4">
                    <span className={`font-semibold ${roleColors[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-dark-text">{user.lastLogin}</td>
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
      
      <Modal title="Add New User" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <form onSubmit={handleAddUser} className="space-y-4">
          <div>
            <label htmlFor="userName" className="block text-sm font-medium text-dark-subtle mb-2">Full Name</label>
            <input type="text" id="userName" value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required />
          </div>
          <div>
            <label htmlFor="userEmail" className="block text-sm font-medium text-dark-subtle mb-2">Email</label>
            <input type="email" id="userEmail" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary" required />
          </div>
          <div>
            <label htmlFor="userRole" className="block text-sm font-medium text-dark-subtle mb-2">Role</label>
            <select id="userRole" value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value as User['role']})} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary">
              <option>Developer</option>
              <option>Admin</option>
              <option>Viewer</option>
            </select>
          </div>
          <div className="flex justify-end pt-4 space-x-3">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Add User</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UserManagement;
