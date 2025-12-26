import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Store, 
  ChevronDown,
  ChevronRight,
  Package,
  Printer,
  Globe,
  ShoppingCart,
  ArrowRightLeft,
  Ticket,
  Users,
  UserCog,
  Settings
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { 
    id: 'dashboard',
    label: 'Dashboard', 
    icon: LayoutDashboard, 
    path: '/dashboard' 
  },
  { 
    id: 'services',
    label: 'Services', 
    icon: Package, 
    children: [
      { label: 'Mail & Ship', path: '/mail-ship', icon: Package },
      { label: 'Print & Scan', path: '/print-scan', icon: Printer },
      { label: 'Remote Services', path: '/remote-services', icon: Globe },
    ]
  },
];

const managementItems = [
  { label: 'Orders', icon: ShoppingCart, path: '/orders' },
  { label: 'Transactions', icon: ArrowRightLeft, path: '/transactions' },
  { label: 'Tickets', icon: Ticket, path: '/tickets' },
  { label: 'Clients', icon: Users, path: '/clients' },
  { label: 'Staff', icon: UserCog, path: '/staff' },
];

const systemItems = [
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar() {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['services']);
  const location = useLocation();

  const toggleMenu = (id: string) => {
    setExpandedMenus(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <aside className="w-64 bg-white border-r border-slate-100 fixed left-0 top-0 h-screen overflow-y-auto z-30">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-semibold text-slate-900 block text-sm">POS Retail Store</span>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div className="p-3">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <div key={item.id}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className={`sidebar-item w-full justify-between ${
                      item.children.some(c => isActive(c.path)) ? 'active' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                    {expandedMenus.includes(item.id) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                  {expandedMenus.includes(item.id) && (
                    <div className="ml-6 pl-3 border-l border-slate-100 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
                        >
                          <child.icon className="w-4 h-4" />
                          <span>{child.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.path!}
                  className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Management */}
      <div className="p-3 pt-0">
        <p className="px-3 py-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Management</p>
        <nav className="space-y-1">
          {managementItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* System */}
      <div className="p-3 pt-0">
        <p className="px-3 py-2 text-xs font-medium text-slate-400 uppercase tracking-wider">System</p>
        <nav className="space-y-1">
          {systemItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100 bg-white">
        <p className="text-xs text-slate-500">Store 001 - Williston SC</p>
      </div>
    </aside>
  );
}
