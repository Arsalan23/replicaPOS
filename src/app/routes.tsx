import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';

// Auth pages
import Login from '@/features/auth/pages/Login';
import Verify from '@/features/auth/pages/Verify';
import ForgotPassword from '@/features/auth/pages/ForgotPassword';
import ResetPassword from '@/features/auth/pages/ResetPassword';

// Main pages
import Dashboard from '@/features/dashboard/pages/Dashboard';
import MailShip from '@/features/mail-ship/pages/MailShip';
import CreateShipment from '@/features/mail-ship/pages/CreateShipment';
import PrintScan from '@/features/print-scan/pages/PrintScan';
import RemoteServices from '@/features/remote-services/pages/RemoteServices';
import Orders from '@/features/orders/pages/Orders';
import Transactions from '@/features/transactions/pages/Transactions';
import Tickets from '@/features/tickets/pages/Tickets';
import Customers from '@/features/customers/pages/Customers';
import Staff from '@/features/staff/pages/Staff';
import Settings from '@/features/settings/pages/Settings';
import Cart from '@/features/cart/pages/Cart';
import Checkout from '@/features/checkout/pages/Checkout';

export const router = createBrowserRouter([
  // Auth Routes (no layout)
  { path: '/login', element: <Login /> },
  { path: '/verify', element: <Verify /> },
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/reset-password', element: <ResetPassword /> },
  
  // Protected Routes (with layout)
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      
      // Services
      { path: 'mail-ship', element: <MailShip /> },
      { path: 'mail-ship/create', element: <CreateShipment /> },
      { path: 'mail-ship/drop-off', element: <CreateShipment /> },
      { path: 'mail-ship/return', element: <CreateShipment /> },
      { path: 'print-scan', element: <PrintScan /> },
      { path: 'print-scan/print', element: <PrintScan /> },
      { path: 'print-scan/scan', element: <PrintScan /> },
      { path: 'remote-services', element: <RemoteServices /> },
      { path: 'remote-services/transcription', element: <RemoteServices /> },
      { path: 'remote-services/translation', element: <RemoteServices /> },
      { path: 'remote-services/typing', element: <RemoteServices /> },
      { path: 'remote-services/support', element: <RemoteServices /> },
      
      // Cart & Checkout
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      
      // Management
      { path: 'orders', element: <Orders /> },
      { path: 'transactions', element: <Transactions /> },
      { path: 'tickets', element: <Tickets /> },
      { path: 'clients', element: <Customers /> },
      { path: 'customers', element: <Customers /> },
      { path: 'staff', element: <Staff /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);
