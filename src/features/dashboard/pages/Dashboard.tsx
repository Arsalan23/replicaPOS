import { Package, Printer, Globe, Scale, Tag, Receipt, Banknote, Check, Clock, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services = [
  { 
    id: 'mail-ship', 
    label: 'Mail/Ship', 
    description: 'Create a shipment or process a drop-off',
    icon: Package, 
    path: '/mail-ship',
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
  },
  { 
    id: 'print-scan', 
    label: 'Print/Scan', 
    description: 'Start a document or project print',
    icon: Printer, 
    path: '/print-scan',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  { 
    id: 'remote', 
    label: 'Remote Services', 
    description: 'Start a remote service request',
    icon: Globe, 
    path: '/remote-services',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
];

const hardware = [
  { label: 'Scale', value: '0 lb', status: 'Connected', icon: Scale, color: 'text-emerald-500' },
  { label: 'Label Printer', value: 'Ready', status: 'Connected', icon: Tag, color: 'text-emerald-500' },
  { label: 'Receipt Printer', value: 'Ready', status: 'Connected', icon: Receipt, color: 'text-emerald-500' },
  { label: 'Cash Drawer', value: '$142.00', status: 'Connected', icon: Banknote, color: 'text-emerald-500' },
];

const recentOrders = [
  { id: 'ORD-10421', type: 'Mail/Ship', service: 'FedEx 2-Day', status: 'In Progress', amount: '$64.10', time: '2 min ago' },
  { id: 'ORD-10420', type: 'Print', service: 'Scan (35 pages)', status: 'Completed', amount: '$18.50', time: '15 min ago' },
  { id: 'ORD-10419', type: 'Remote', service: 'Transcription', status: 'Pending', amount: '$42.00', time: '1 hr ago' },
];

const todayStats = [
  { label: 'Total Sales', value: '$1,234.56', change: '+12.5%', positive: true },
  { label: 'Orders', value: '23', change: '+5', positive: true },
  { label: 'Avg Order', value: '$53.67', change: '-2.1%', positive: false },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Progress': return 'badge-blue';
      case 'Completed': return 'badge-green';
      case 'Pending': return 'badge-yellow';
      default: return 'badge-gray';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'In Progress': return <Clock className="w-3 h-3" />;
      case 'Completed': return <Check className="w-3 h-3" />;
      case 'Pending': return <AlertCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-900">Welcome back, Mike!</h1>
        <p className="text-slate-500">Here's what's happening at Store 001 today.</p>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {todayStats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
              <span className={`text-sm font-medium ${stat.positive ? 'text-emerald-600' : 'text-red-500'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Services */}
        <div className="col-span-2">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => navigate(service.path)}
                className="card card-hover p-5 text-left"
              >
                <div className={`w-12 h-12 ${service.iconBg} rounded-xl flex items-center justify-center mb-4`}>
                  <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>
                <h3 className="font-medium text-slate-900 mb-1">{service.label}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{service.description}</p>
              </button>
            ))}
          </div>

          {/* Recent Orders */}
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Orders</h2>
          <div className="card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Order ID</th>
                  <th className="table-header">Type</th>
                  <th className="table-header">Service</th>
                  <th className="table-header">Status</th>
                  <th className="table-header">Amount</th>
                  <th className="table-header">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={i} className="table-row cursor-pointer" onClick={() => navigate('/orders')}>
                    <td className="table-cell font-medium">{order.id}</td>
                    <td className="table-cell">{order.type}</td>
                    <td className="table-cell">{order.service}</td>
                    <td className="table-cell">
                      <span className={`badge ${getStatusBadge(order.status)} flex items-center gap-1 w-fit`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </td>
                    <td className="table-cell font-medium">{order.amount}</td>
                    <td className="table-cell text-slate-500">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 border-t border-slate-100 text-center">
              <button onClick={() => navigate('/orders')} className="text-cyan-600 hover:text-cyan-700 text-sm font-medium">
                View All Orders →
              </button>
            </div>
          </div>
        </div>

        {/* Hardware Status */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Hardware Status</h2>
          <div className="card p-4 space-y-4">
            {hardware.map((device) => (
              <div key={device.label} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <device.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{device.label}</p>
                    <p className="text-sm text-slate-500">{device.value}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  <span className="text-xs text-slate-500">{device.status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <h2 className="text-lg font-semibold text-slate-900 mt-6 mb-4">Pending Tasks</h2>
          <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between p-3 bg-amber-50 border border-amber-100 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span className="text-sm text-slate-700">3 orders awaiting pickup</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-slate-700">2 tickets need response</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
