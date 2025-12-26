import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <footer className="px-6 py-4 border-t border-gray-100 bg-white">
          <p className="text-sm text-gray-500">Store 001 - Williston SC</p>
        </footer>
      </div>
    </div>
  );
}
