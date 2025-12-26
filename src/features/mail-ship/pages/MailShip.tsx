import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Truck, RotateCcw } from 'lucide-react';

const services = [
  {
    id: 'create-shipment',
    title: 'Create a Shipment',
    description: 'Ship a package and print a new shipping label',
    icon: Package,
    tags: ['Weighing', 'Packing', 'Label Printing'],
    path: '/mail-ship/create',
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
  },
  {
    id: 'drop-off',
    title: 'Drop Off a Pre-Labeled Package',
    description: 'Customer already has a prepaid label and needs a receipt',
    icon: Truck,
    tags: ['UPS', 'USPS', 'FedEx', 'Amazon'],
    path: '/mail-ship/drop-off',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'return',
    title: 'Process a Third-Party Return',
    description: 'Scan or enter a return code to process a partner return',
    icon: RotateCcw,
    tags: ['Happy Returns', 'Loop', 'Amazon'],
    path: '/mail-ship/return',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
];

export default function MailShip() {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Mail/Ship</h1>
        </div>
      </div>

      {/* Service Selection */}
      <div className="mb-6">
        <p className="text-slate-600 mb-6">
          <span className="font-medium text-slate-900">What are you helping the customer with?</span>
          {' '}Choose one to continue
        </p>

        <div className="space-y-4">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => navigate(service.path)}
              className="service-card w-full text-left"
            >
              <div className={`w-12 h-12 ${service.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <service.icon className={`w-6 h-6 ${service.iconColor}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-slate-900 mb-1">{service.title}</h3>
                <p className="text-sm text-slate-500 mb-3">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-slate-500">Includes:</span>
                  {service.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
