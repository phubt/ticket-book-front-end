export type UserRole = 'admin' | 'agent' | 'client';

export type TicketStatus = 'todo' | 'inprogress' | 'done' | 'backlog' | 'notabug';

export type TicketPriority = 'critical' | 'high' | 'medium' | 'low';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyId: string;
  avatar?: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  domain: string;
  logo?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  companyId: string;
  leadId: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  key: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  projectId: string;
  assigneeId?: string;
  reporterId: string;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  ticketId: string;
  userId: string;
  content: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  ticketId: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedBy: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface TicketStats {
  totalTickets: number;
  byStatus: Record<TicketStatus, number>;
  byCompany: { companyId: string; companyName: string; count: number }[];
  byPriority: Record<TicketPriority, number>;
}
