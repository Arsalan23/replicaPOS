import { useState } from 'react';
import { Search, Filter, Plus, Eye, Users, UserCheck, Shield, UserPlus } from 'lucide-react';

const stats = [
  { label: 'Total Staff', value: '8', icon: Users, color: 'bg-slate-100 text-slate-600' },
  { label: 'Online Now', value: '4', icon: UserCheck, color: 'bg-emerald-100 text-emerald-600' },
  { label: 'Admins', value: '2', icon: Shield, color: 'bg-blue-100 text-blue-600' },
  { label: 'Pending Invites', value: '1', icon: UserPlus, color: 'bg-amber-100 text-amber-600' },
];

const staff = [
  { id: 'E-1001', name: 'Mike Johnson', email: 'mike.j@store.com', role: 'Manager', status: 'Online', lastActive: 'Now' },
  { id: 'E-1002', name: 'Sarah Chen', email: 'sarah.c@store.com', role: 'Cashier', status: 'Online', lastActive: 'Now' },
  { id: 'E-1003', name: 'David Park', email: 'd.park@store.com', role: 'Cashier', status: 'Offline', lastActive: '2 hours ago' },
  { id: 'E-1004', name: 'Lisa Williams', email: 'lisa.w@store.com', role: 'Admin', status: 'Online', lastActive: 'Now' },
];

export default function Staff() {
  const [search, setSearch] = useState('');

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-900">Staff</h1>
        <button className="btn-accent flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className="text-lg font-semibold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search staff..." className="input pl-10" />
        </div>
        <button className="btn-secondary flex items-center gap-2"><Filter className="w-4 h-4" /> Role</button>
        <button className="btn-secondary flex items-center gap-2"><Filter className="w-4 h-4" /> Status</button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">Staff ID</th>
              <th className="table-header">Name</th>
              <th className="table-header">Email</th>
              <th className="table-header">Role</th>
              <th className="table-header">Status</th>
              <th className="table-header">Last Active</th>
              <th className="table-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member, i) => (
              <tr key={i} className="table-row">
                <td className="table-cell font-medium">{member.id}</td>
                <td className="table-cell">{member.name}</td>
                <td className="table-cell text-slate-500">{member.email}</td>
                <td className="table-cell"><span className={`badge ${member.role === 'Admin' ? 'badge-purple' : member.role === 'Manager' ? 'badge-blue' : 'badge-gray'}`}>{member.role}</span></td>
                <td className="table-cell"><span className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${member.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>{member.status}</span></td>
                <td className="table-cell text-slate-500">{member.lastActive}</td>
                <td className="table-cell"><button className="text-cyan-600 hover:text-cyan-700 text-sm font-medium flex items-center gap-1"><Eye className="w-4 h-4" /> View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

