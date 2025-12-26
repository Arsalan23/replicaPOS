import { useState } from 'react';
import { Search, Filter, DollarSign, CreditCard, Banknote, Smartphone, Eye } from 'lucide-react';

const stats = [
  { label: 'Total Transactions', value: '4', icon: DollarSign, color: 'bg-slate-100 text-slate-600' },
  { label: 'Card Payments', value: '2', icon: CreditCard, color: 'bg-blue-100 text-blue-600' },
  { label: 'Cash Payments', value: '1', icon: Banknote, color: 'bg-emerald-100 text-emerald-600' },
  { label: 'Digital Payments', value: '1', icon: Smartphone, color: 'bg-purple-100 text-purple-600' },
  { label: 'Total Revenue', value: '$171.35', icon: DollarSign, color: 'bg-cyan-100 text-cyan-600' },
];

const transactions = [
  { id: 'TXN-90241', order: 'ORD-10421', service: 'Mail/Ship', method: 'Credit Card', status: 'Completed', amount: '$64.10', date: 'Sep 18, 2:47 PM' },
  { id: 'TXN-90240', order: 'ORD-10420', service: 'Print', method: 'Cash', status: 'Completed', amount: '$18.50', date: 'Sep 18, 1:15 PM' },
  { id: 'TXN-90239', order: 'ORD-10415', service: 'Mail/Ship', method: 'Apple Pay', status: 'Completed', amount: '$31.20', date: 'Sep 17, 4:33 PM' },
  { id: 'TXN-90238', order: 'ORD-10412', service: 'Remote', method: 'Credit Card', status: 'Refunded', amount: '$57.55', date: 'Sep 16, 11:22 AM' },
];

export default function Transactions() {
  const [search, setSearch] = useState('');

  const getMethodIcon = (method: string) => {
    if (method.includes('Card')) return <CreditCard className="w-4 h-4" />;
    if (method === 'Cash') return <Banknote className="w-4 h-4" />;
    return <Smartphone className="w-4 h-4" />;
  };

  return (
    <div>
      <h1 className="text-xl font-semibold text-slate-900 mb-6">Transactions</h1>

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
            placeholder="Search transactions..."
            className="input pl-10"
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> Payment Method
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-4 h-4" /> Service Type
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
              <th className="table-header">Transaction ID</th>
              <th className="table-header">Linked Order</th>
              <th className="table-header">Service Type</th>
              <th className="table-header">Payment Method</th>
              <th className="table-header">Status</th>
              <th className="table-header">Amount</th>
              <th className="table-header">Date</th>
              <th className="table-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn, i) => (
              <tr key={i} className="table-row">
                <td className="table-cell font-medium">{txn.id}</td>
                <td className="table-cell text-cyan-600">{txn.order}</td>
                <td className="table-cell">{txn.service}</td>
                <td className="table-cell">
                  <span className="flex items-center gap-2">
                    {getMethodIcon(txn.method)}
                    {txn.method}
                  </span>
                </td>
                <td className="table-cell">
                  <span className={`badge ${txn.status === 'Completed' ? 'badge-green' : 'badge-red'}`}>
                    {txn.status}
                  </span>
                </td>
                <td className="table-cell font-medium">{txn.amount}</td>
                <td className="table-cell text-slate-500">{txn.date}</td>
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

