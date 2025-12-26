import { useState } from 'react';
import { Search, Filter, Plus, Eye, Users, UserPlus, Star, ShoppingBag, DollarSign } from 'lucide-react';

const stats = [
  { label: 'Total Customers', value: '36', icon: Users, color: 'bg-slate-100 text-slate-600' },
  { label: 'New This Month', value: '4', icon: UserPlus, color: 'bg-cyan-100 text-cyan-600' },
  { label: 'Loyalty Members', value: '27', icon: Star, color: 'bg-amber-100 text-amber-600' },
  { label: 'Total Orders', value: '158', icon: ShoppingBag, color: 'bg-emerald-100 text-emerald-600' },
  { label: 'Total Revenue', value: '$8,340.70', icon: DollarSign, color: 'bg-blue-100 text-blue-600' },
];

const customers = [
  { id: 'C-10045', name: 'Michael Chen', email: 'michael.c@email.com', phone: '(555) 123-4567', orders: 12, totalSpent: '$340.50', member: true, lastVisit: 'Sep 18, 2024' },
  { id: 'C-10044', name: 'Sarah Johnson', email: 'sarah.j@corp.com', phone: '(555) 234-5678', orders: 28, totalSpent: '$2,150.00', member: true, lastVisit: 'Sep 17, 2024' },
  { id: 'C-10043', name: 'David Park', email: 'dpark@mail.com', phone: '(555) 345-6789', orders: 5, totalSpent: '$89.75', member: false, lastVisit: 'Sep 15, 2024' },
  { id: 'C-10042', name: 'John Smith', email: 'j.smith@email.com', phone: '(555) 456-7890', orders: 19, totalSpent: '$876.25', member: true, lastVisit: 'Sep 14, 2024' },
];

export default function Customers() {
  const [search, setSearch] = useState('');

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-900">Customers</h1>
        <button className="btn-accent flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Customer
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
            placeholder="Search customers..."
            className="input pl-10"
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> Loyalty Status
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> Activity
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">Customer ID</th>
              <th className="table-header">Name</th>
              <th className="table-header">Email</th>
              <th className="table-header">Phone</th>
              <th className="table-header">Orders</th>
              <th className="table-header">Total Spent</th>
              <th className="table-header">Loyalty</th>
              <th className="table-header">Last Visit</th>
              <th className="table-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, i) => (
              <tr key={i} className="table-row">
                <td className="table-cell font-medium">{customer.id}</td>
                <td className="table-cell">{customer.name}</td>
                <td className="table-cell text-slate-500">{customer.email}</td>
                <td className="table-cell">{customer.phone}</td>
                <td className="table-cell">{customer.orders}</td>
                <td className="table-cell font-medium">{customer.totalSpent}</td>
                <td className="table-cell">
                  {customer.member ? (
                    <span className="badge badge-yellow flex items-center gap-1 w-fit">
                      <Star className="w-3 h-3" /> Member
                    </span>
                  ) : (
                    <span className="badge badge-gray">---</span>
                  )}
                </td>
                <td className="table-cell text-slate-500">{customer.lastVisit}</td>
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

