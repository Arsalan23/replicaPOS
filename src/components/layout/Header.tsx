import { ShoppingCart, Bell, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const cartCount = 2;

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-end px-6 gap-4">
      {/* Cart */}
      <button 
        onClick={() => navigate('/cart')}
        className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <ShoppingCart className="w-5 h-5 text-slate-600" />
        {cartCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-cyan-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>

      {/* Notifications */}
      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
        <Bell className="w-5 h-5 text-slate-600" />
      </button>

      {/* User Menu */}
      <div className="relative">
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="flex items-center gap-3 p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-700 text-sm font-semibold">
            M
          </div>
          <span className="text-sm font-medium text-slate-700">Mike Johnson</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </button>

        {showUserMenu && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setShowUserMenu(false)}
            />
            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 py-1">
              <button 
                onClick={() => {
                  setShowUserMenu(false);
                  navigate('/settings');
                }}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                Profile Settings
              </button>
              <button 
                onClick={() => {
                  setShowUserMenu(false);
                  navigate('/settings');
                }}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                Account
              </button>
              <div className="border-t border-slate-100 my-1" />
              <button 
                onClick={() => {
                  setShowUserMenu(false);
                  navigate('/login');
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
