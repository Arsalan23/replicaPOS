import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, ScanLine } from 'lucide-react';

const services = [
  {
    id: 'print',
    title: 'Print Documents',
    description: 'Print files and choose paper, color, and finishing options',
    icon: Printer,
    tags: ['Color', 'Duplex', 'Binding', 'Special Paper'],
    path: '/print-scan/print',
  },
  {
    id: 'scan',
    title: 'Scan Documents',
    description: 'Scan physical pages and deliver as PDF or JPEG',
    icon: ScanLine,
    tags: ['PDF', 'JPEG', 'Email Delivery', 'USB Delivery'],
    path: '/print-scan/scan',
  },
];

export default function PrintScan() {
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
        <h1 className="text-xl font-semibold text-slate-900">Print/Scan</h1>
      </div>

      {/* Service Selection */}
      <div>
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
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <service.icon className="w-6 h-6 text-cyan-600" />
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
