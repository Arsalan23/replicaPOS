import { useState } from 'react';
import { Search, Filter, Eye, Package, Clock, CheckCircle, AlertCircle, DollarSign } from 'lucide-react';

const stats = [
  { label: 'Total Orders', value: '8', icon: Package, color: 'bg-slate-100 text-slate-600' },
  { label: 'In Progress', value: '2', icon: Clock, color: 'bg-blue-100 text-blue-600' },
  { label: 'Completed', value: '2', icon: CheckCircle, color: 'bg-emerald-100 text-emerald-600' },
  { label: 'Pending', value: '2', icon: AlertCircle, color: 'bg-amber-100 text-amber-600' },
  { label: 'Total Revenue', value: '$366.73', icon: DollarSign, color: 'bg-cyan-100 text-cyan-600' },
];

const orders = [
  { id: 'ORD-10421', type: 'Mail/Ship', service: 'FedEx 2-Day', customer: 'John Smith', status: 'In Progress', payment: 'Paid (card)', total: '$64.10', date: 'Sep 18, 2:41 PM' },
  { id: 'ORD-10420', type: 'Print/Scan', service: 'Scan (35 pages)', customer: 'Walk-in', status: 'Completed', payment: 'Cash', total: '$18.50', date: 'Sep 18, 1:12 PM' },
  { id: 'ORD-10419', type: 'Remote', service: 'Transcription', customer: 'Sarah Khan', status: 'Pending', payment: 'Unpaid', total: '$42.00', date: 'Sep 17, 6:05 PM' },
  { id: 'ORD-10418', type: 'Consultation', service: 'Website Project', customer: 'Michael Ross', status: 'Scheduled', payment: '---', total: '---', date: 'Sep 17, 3:22 PM' },
  { id: 'ORD-10421', type: 'Remote', service: 'Typing / Data Entry', customer: 'Corporate Client', status: 'Awaiting Quote', payment: '---', total: '---', date: 'Sep 17, 11:40 AM' },
];

export default function Orders() {
  const [search, setSearch] = useState('');

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      'In Progress': 'badge-blue',
      'Completed': 'badge-green',
      'Pending': 'badge-gray',
      'Scheduled': 'badge-purple',
      'Awaiting Quote': 'badge-yellow',
    };
    return styles[status] || 'badge-gray';
  };

  return (
    <div>
      <h1 className="text-xl font-semibold text-slate-900 mb-6">Orders</h1>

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
          <Filter className="w-4 h-4" /> Status
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> Order Type
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> Date Range
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">Order ID</th>
              <th className="table-header">Type</th>
              <th className="table-header">Service</th>
              <th className="table-header">Customer</th>
              <th className="table-header">Status</th>
              <th className="table-header">Payment Method</th>
              <th className="table-header">Total</th>
              <th className="table-header">Created Date</th>
              <th className="table-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={i} className="table-row">
                <td className="table-cell font-medium">{order.id}</td>
                <td className="table-cell">{order.type}</td>
                <td className="table-cell">{order.service}</td>
                <td className="table-cell">{order.customer}</td>
                <td className="table-cell">
                  <span className={`badge ${getStatusBadge(order.status)}`}>{order.status}</span>
                </td>
                <td className="table-cell">{order.payment}</td>
                <td className="table-cell font-medium">{order.total}</td>
                <td className="table-cell text-slate-500">{order.date}</td>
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

