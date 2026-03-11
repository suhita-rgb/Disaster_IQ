import { useState } from 'react';
import { Search, Plus, Shield, Building2, Truck, Heart, User } from 'lucide-react';
import { UserRole } from '../types';

// Mock users data
const mockUsers = [
  { id: '1', name: 'John Administrator', email: 'john.admin@disasteriq.com', role: 'admin' as UserRole, location: 'HQ', phone: '+1 555-0101', status: 'active' },
  { id: '2', name: 'Sarah Governor', email: 'sarah.gov@state.gov', role: 'government' as UserRole, location: 'State Capitol', phone: '+1 555-0102', status: 'active' },
  { id: '3', name: 'Mike Rescue Lead', email: 'mike.rescue@fema.gov', role: 'rescue' as UserRole, location: 'Houston Station', phone: '+1 555-0103', status: 'active' },
  { id: '4', name: 'Emily Volunteer', email: 'emily.vol@gmail.com', role: 'volunteer' as UserRole, location: 'Community Center', phone: '+1 555-0104', status: 'active' },
  { id: '5', name: 'David Citizen', email: 'david.citizen@email.com', role: 'citizen' as UserRole, location: 'Houston, TX', phone: '+1 555-0105', status: 'active' },
  { id: '6', name: 'Lisa Rescue', email: 'lisa.rescue@fema.gov', role: 'rescue' as UserRole, location: 'Miami Station', phone: '+1 555-0106', status: 'active' },
  { id: '7', name: 'Tom Volunteer', email: 'tom.vol@gmail.com', role: 'volunteer' as UserRole, location: 'Red Cross', phone: '+1 555-0107', status: 'inactive' },
];

const roleIcons: Record<UserRole, React.ReactNode> = {
  admin: <Shield className="w-4 h-4" />,
  government: <Building2 className="w-4 h-4" />,
  rescue: <Truck className="w-4 h-4" />,
  volunteer: <Heart className="w-4 h-4" />,
  citizen: <User className="w-4 h-4" />,
};

const roleColors: Record<UserRole, string> = {
  admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  government: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  rescue: 'bg-red-500/20 text-red-400 border-red-500/30',
  volunteer: 'bg-green-500/20 text-green-400 border-green-500/30',
  citizen: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
};

export function UsersView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filteredUsers = mockUsers.filter(user => {
    if (roleFilter !== 'all' && user.role !== roleFilter) return false;
    if (searchTerm && !user.name.toLowerCase().includes(searchTerm.toLowerCase()) && !user.email.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: mockUsers.length,
    admins: mockUsers.filter(u => u.role === 'admin').length,
    government: mockUsers.filter(u => u.role === 'government').length,
    rescue: mockUsers.filter(u => u.role === 'rescue').length,
    volunteers: mockUsers.filter(u => u.role === 'volunteer').length,
    citizens: mockUsers.filter(u => u.role === 'citizen').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-slate-400">Manage users and their roles</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
          <Plus className="w-5 h-5" />
          Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-white">{stats.total}</p>
          <p className="text-sm text-slate-400">Total Users</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-purple-400">{stats.admins}</p>
          <p className="text-sm text-slate-400">Admins</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-blue-400">{stats.government}</p>
          <p className="text-sm text-slate-400">Government</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-red-400">{stats.rescue}</p>
          <p className="text-sm text-slate-400">Rescue</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-green-400">{stats.volunteers}</p>
          <p className="text-sm text-slate-400">Volunteers</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-amber-400">{stats.citizens}</p>
          <p className="text-sm text-slate-400">Citizens</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-red-500"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="government">Government</option>
          <option value="rescue">Rescue Team</option>
          <option value="volunteer">Volunteer</option>
          <option value="citizen">Citizen</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="text-left text-sm font-medium text-slate-300 px-6 py-4">User</th>
                <th className="text-left text-sm font-medium text-slate-300 px-6 py-4">Role</th>
                <th className="text-left text-sm font-medium text-slate-300 px-6 py-4">Location</th>
                <th className="text-left text-sm font-medium text-slate-300 px-6 py-4">Status</th>
                <th className="text-right text-sm font-medium text-slate-300 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center text-white font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-white">{user.name}</p>
                        <p className="text-sm text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-sm ${roleColors[user.role]}`}>
                      {roleIcons[user.role]}
                      <span className="capitalize">{user.role}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-300">{user.location}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-green-400' : 'bg-slate-400'}`} />
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-white transition-colors">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
