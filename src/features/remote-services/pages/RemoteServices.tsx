import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Globe, Keyboard, Headphones } from 'lucide-react';

const services = [
  {
    id: 'transcription',
    title: 'Transcription',
    description: 'Convert audio/video into text.',
    icon: FileText,
    path: '/remote-services/transcription',
  },
  {
    id: 'translation',
    title: 'Translation',
    description: 'Translate documents to a new language.',
    icon: Globe,
    path: '/remote-services/translation',
  },
  {
    id: 'typing',
    title: 'Typing / Data Entry',
    description: 'Upload files and get a quote.',
    icon: Keyboard,
    path: '/remote-services/typing',
  },
  {
    id: 'support',
    title: 'Support Services',
    description: 'Choose a standard package or book a consultation.',
    icon: Headphones,
    path: '/remote-services/support',
  },
];

export default function RemoteServices() {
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
        <h1 className="text-xl font-semibold text-slate-900">Remote Services</h1>
      </div>

      {/* Service Selection */}
      <div>
        <p className="text-slate-600 mb-6">
          <span className="font-medium text-slate-900">What are you helping the customer with?</span>
          {' '}Choose one to continue
        </p>

        <div className="grid grid-cols-2 gap-4">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => navigate(service.path)}
              className="card card-hover p-6 text-center"
            >
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <service.icon className="w-6 h-6 text-slate-600" />
              </div>
              <h3 className="font-medium text-slate-900 mb-1">{service.title}</h3>
              <p className="text-sm text-slate-500">{service.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
