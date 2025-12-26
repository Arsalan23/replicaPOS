export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'cashier' | 'manager';
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
}

export interface ServiceOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
}

export interface ShipmentDetails {
  id: string;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  destination: Address;
  carrier: Carrier;
  trackingNumber?: string;
  status: 'pending' | 'shipped' | 'delivered';
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Carrier {
  id: string;
  name: string;
  estimatedDelivery: string;
  price: number;
}

export interface PrintScanJob {
  id: string;
  type: 'print' | 'scan';
  pages: number;
  copies: number;
  paperSize: 'A4' | 'Letter' | 'Legal';
  resolution: 'standard' | 'high' | 'premium';
  format: 'pdf' | 'jpg' | 'png';
  addOns: string[];
  price: number;
}

export interface RemoteService {
  id: string;
  type: 'transcription' | 'translation' | 'typing' | 'support';
  files: File[];
  specifications: Record<string, unknown>;
  status: 'pending' | 'in_progress' | 'completed';
  price: number;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'check';
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}

