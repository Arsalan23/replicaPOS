import type { Ticket } from './support-tickets.types';

export const mockTickets: Ticket[] = [
  {
    id: 'TKT001',
    title: 'Printer not working',
    description: 'The printer on floor 2 is not responding',
    status: 'open',
    priority: 'high',
    category: 'Hardware',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'TKT002',
    title: 'Software update needed',
    description: 'POS system needs latest security update',
    status: 'in_progress',
    priority: 'medium',
    category: 'Software',
    assignedTo: 'IT Team',
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-15T08:00:00Z',
  },
  {
    id: 'TKT003',
    title: 'Network connectivity issues',
    description: 'Intermittent network drops affecting transactions',
    status: 'resolved',
    priority: 'urgent',
    category: 'Network',
    assignedTo: 'Network Team',
    createdAt: '2024-01-13T14:20:00Z',
    updatedAt: '2024-01-14T16:45:00Z',
  },
];

export const ticketCategories = ['Hardware', 'Software', 'Network', 'Supplies', 'Other'];

