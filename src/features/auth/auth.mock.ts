import type { AuthResponse } from './auth.types';

export const mockUser: AuthResponse = {
  user: {
    id: '1',
    email: 'admin@pos.com',
    name: 'John Doe',
    role: 'admin',
  },
  token: 'mock-jwt-token-' + Date.now(),
};

export const mockUsers = [
  { email: 'admin@pos.com', password: 'admin123', role: 'admin' as const },
  { email: 'cashier@pos.com', password: 'cashier123', role: 'cashier' as const },
  { email: 'manager@pos.com', password: 'manager123', role: 'manager' as const },
];

