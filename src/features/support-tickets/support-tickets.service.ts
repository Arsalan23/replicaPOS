import type { Ticket, CreateTicketPayload } from './support-tickets.types';
import { mockTickets } from './support-tickets.mock';

export class SupportTicketsService {
  static async getTickets(): Promise<Ticket[]> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return mockTickets;
  }

  static async createTicket(payload: CreateTicketPayload): Promise<Ticket> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newTicket: Ticket = {
      id: 'TKT' + (mockTickets.length + 1).toString().padStart(3, '0'),
      ...payload,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return newTicket;
  }

  static async updateTicketStatus(ticketId: string, status: Ticket['status']): Promise<Ticket> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const ticket = mockTickets.find((t) => t.id === ticketId);
    if (!ticket) throw new Error('Ticket not found');

    return {
      ...ticket,
      status,
      updatedAt: new Date().toISOString(),
    };
  }
}

