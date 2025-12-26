import { useState } from 'react';
import { Search, Filter, Plus, Eye, AlertCircle, Clock, Users, CheckCircle } from 'lucide-react';

const stats = [
  { label: 'Open Tickets', value: '3', icon: AlertCircle, color: 'bg-slate-100 text-slate-600' },
  { label: 'Awaiting Customer', value: '3', icon: Clock, color: 'bg-amber-100 text-amber-600' },
  { label: 'Awaiting Staff', value: '3', icon: Users, color: 'bg-blue-100 text-blue-600' },
  { label: 'Overdue', value: '0', icon: AlertCircle, color: 'bg-red-100 text-red-600' },
  { label: 'Resolved Today', value: '3', icon: CheckCircle, color: 'bg-emerald-100 text-emerald-600' },
];

const tickets = [
  { id: 'TKT-10245', type: 'Order Issue', order: 'MS-10482', customer: 'John Smith', status: 'Draft', priority: 'High', updated: '2 mins ago' },
  { id: 'TKT-10244', type: 'Payment Issue', order: 'PR-10481', customer: 'Michael Chen', status: 'In Progress...', priority: 'Medium', updated: '15 mins ago' },
  { id: 'TKT-10245', type: 'Service Issue', order: 'RS-10479', customer: 'David Park', status: 'Waiting on customer', priority: 'Low', updated: '2 mins ago' },
  { id: 'TKT-10245', type: 'General Inquiry', order: 'MS-10482', customer: 'John Smith', status: 'Waiting on staff', priority: 'High', updated: '2 mins ago' },
  { id: 'TKT-10245', type: 'General Inquiry', order: 'MS-10482', customer: 'John Smith', status: 'Resolved', priority: 'Medium', updated: '2 mins ago' },
];

export default function Tickets() {
  const [search, setSearch] = useState('');

  const getPriorityBadge = (priority: string) => {
    const styles: Record<string, string> = {
      'High': 'badge-red',
      'Medium': 'badge-yellow',
      'Low': 'badge-green',
    };
    return styles[priority] || 'badge-gray';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-900">Support Tickets</h1>
        <button className="btn-accent flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Ticket
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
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

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="input pl-10"
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> All Status
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> All Priority
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> All Types
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">Ticket ID</th>
              <th className="table-header">Issue Type</th>
              <th className="table-header">Linked Order</th>
              <th className="table-header">Customer</th>
              <th className="table-header">Status</th>
              <th className="table-header">Priority</th>
              <th className="table-header">Last Updated</th>
              <th className="table-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket, i) => (
              <tr key={i} className="table-row">
                <td className="table-cell font-medium">{ticket.id}</td>
                <td className="table-cell">{ticket.type}</td>
                <td className="table-cell text-cyan-600">{ticket.order}</td>
                <td className="table-cell">{ticket.customer}</td>
                <td className="table-cell text-slate-500">{ticket.status}</td>
                <td className="table-cell">
                  <span className={`badge ${getPriorityBadge(ticket.priority)}`}>{ticket.priority}</span>
                </td>
                <td className="table-cell text-slate-500">{ticket.updated}</td>
                <td className="table-cell">
                  <button className="text-cyan-600 hover:text-cyan-700 text-sm font-medium flex items-center gap-1">
                    <Eye className="w-4 h-4" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

