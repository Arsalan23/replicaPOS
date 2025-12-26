export const APP_NAME = 'POS Retail Store';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  VERIFY: '/verify',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  MAIL_SHIP: '/mail-ship',
  MAIL_SHIP_CREATE: '/mail-ship/create',
  MAIL_SHIP_DROP_OFF: '/mail-ship/drop-off',
  PRINT_SCAN: '/print-scan',
  REMOTE_SERVICES: '/remote-services',
  REMOTE_SERVICES_TRANSCRIPTION: '/remote-services/transcription',
  REMOTE_SERVICES_TRANSLATION: '/remote-services/translation',
  REMOTE_SERVICES_TYPING: '/remote-services/typing',
  REMOTE_SERVICES_SUPPORT: '/remote-services/support',
  CHECKOUT: '/checkout',
  PAYMENT: '/payment',
  SUPPORT_TICKETS: '/support-tickets',
} as const;

export const SERVICE_OPTIONS = [
  {
    id: 'mail-ship',
    name: 'Mail/Ship',
    description: 'Send packages and mail',
    icon: 'Package',
    path: ROUTES.MAIL_SHIP,
  },
  {
    id: 'print-scan',
    name: 'Print/Scan',
    description: 'Print and scan documents',
    icon: 'Printer',
    path: ROUTES.PRINT_SCAN,
  },
  {
    id: 'remote-services',
    name: 'Remote Services',
    description: 'Transcription, translation, and more',
    icon: 'Globe',
    path: ROUTES.REMOTE_SERVICES,
  },
] as const;

export const PAYMENT_METHODS = [
  { id: 'cash', name: 'Cash', icon: 'Banknote' },
  { id: 'card', name: 'Card', icon: 'CreditCard' },
  { id: 'check', name: 'Check', icon: 'FileText' },
] as const;

export const CARRIERS = [
  { id: 'ups', name: 'UPS', estimatedDelivery: '2-3 days' },
  { id: 'fedex', name: 'FedEx', estimatedDelivery: '1-2 days' },
  { id: 'usps', name: 'USPS', estimatedDelivery: '3-5 days' },
  { id: 'dhl', name: 'DHL', estimatedDelivery: '1-2 days' },
] as const;

export const PAPER_SIZES = ['A4', 'Letter', 'Legal'] as const;
export const RESOLUTIONS = ['standard', 'high', 'premium'] as const;
export const FILE_FORMATS = ['pdf', 'jpg', 'png'] as const;

export const TICKET_STATUSES = ['open', 'in_progress', 'resolved', 'closed'] as const;
export const TICKET_PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;

