import { User, Store, CreditCard, Bell, Shield, Palette } from 'lucide-react';
import { useState } from 'react';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'store', label: 'Store Info', icon: Store },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'appearance', label: 'Appearance', icon: Palette },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div>
      <h1 className="text-xl font-semibold text-slate-900 mb-6">Settings</h1>

      <div className="flex gap-6">
        {/* Tabs */}
        <div className="w-56 flex-shrink-0">
          <div className="card p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-slate-100 text-slate-900 font-medium'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="card p-6">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-6">Profile Settings</h2>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-700 text-2xl font-semibold">
                    MJ
                  </div>
                  <div>
                    <button className="btn-secondary text-sm">Change Photo</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                    <input type="text" defaultValue="Mike" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                    <input type="text" defaultValue="Johnson" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" defaultValue="mike.j@store.com" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                    <input type="tel" defaultValue="(555) 123-4567" className="input" />
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'store' && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-6">Store Information</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Store Name</label>
                    <input type="text" defaultValue="Store 001 - Williston SC" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
                    <input type="text" defaultValue="123 Main Street, Williston, SC 29853" className="input" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                      <input type="tel" defaultValue="(803) 555-0100" className="input" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Tax ID</label>
                      <input type="text" defaultValue="XX-XXXXXXX" className="input" />
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            )}

            {(activeTab !== 'profile' && activeTab !== 'store') && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bell className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">{tabs.find(t => t.id === activeTab)?.label} Settings</h3>
                <p className="text-slate-500">Configure your {activeTab} preferences here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

