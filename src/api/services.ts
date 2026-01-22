import { User, Company, Project, Ticket, Comment, Attachment, TicketStats, TicketStatus } from '@/types';
import { mockCompanies, mockUsers, mockProjects, mockTickets, mockComments, mockAttachments } from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Base API URL - replace with actual Go backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Auth
export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    await delay(500);
    const user = mockUsers.find(u => u.email === email);
    if (!user) throw new Error('Invalid credentials');
    return user;
  },
  logout: async (): Promise<void> => {
    await delay(200);
  },
  getCurrentUser: async (): Promise<User | null> => {
    await delay(300);
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  },
};

// Companies
export const companyService = {
  getAll: async (): Promise<Company[]> => {
    await delay(300);
    return [...mockCompanies];
  },
  getById: async (id: string): Promise<Company | undefined> => {
    await delay(200);
    return mockCompanies.find(c => c.id === id);
  },
  create: async (company: Omit<Company, 'id' | 'createdAt'>): Promise<Company> => {
    await delay(400);
    const newCompany: Company = {
      ...company,
      id: String(mockCompanies.length + 1),
      createdAt: new Date().toISOString(),
    };
    mockCompanies.push(newCompany);
    return newCompany;
  },
  update: async (id: string, company: Partial<Company>): Promise<Company> => {
    await delay(400);
    const index = mockCompanies.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Company not found');
    mockCompanies[index] = { ...mockCompanies[index], ...company };
    return mockCompanies[index];
  },
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockCompanies.findIndex(c => c.id === id);
    if (index !== -1) mockCompanies.splice(index, 1);
  },
};

// Users
export const userService = {
  getAll: async (): Promise<User[]> => {
    await delay(300);
    return [...mockUsers];
  },
  getById: async (id: string): Promise<User | undefined> => {
    await delay(200);
    return mockUsers.find(u => u.id === id);
  },
  create: async (user: Omit<User, 'id' | 'createdAt'>): Promise<User> => {
    await delay(400);
    const newUser: User = {
      ...user,
      id: String(mockUsers.length + 1),
      createdAt: new Date().toISOString(),
    };
    mockUsers.push(newUser);
    return newUser;
  },
  update: async (id: string, user: Partial<User>): Promise<User> => {
    await delay(400);
    const index = mockUsers.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    mockUsers[index] = { ...mockUsers[index], ...user };
    return mockUsers[index];
  },
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockUsers.findIndex(u => u.id === id);
    if (index !== -1) mockUsers.splice(index, 1);
  },
};

// Projects
export const projectService = {
  getAll: async (): Promise<Project[]> => {
    await delay(300);
    return [...mockProjects];
  },
  getById: async (id: string): Promise<Project | undefined> => {
    await delay(200);
    return mockProjects.find(p => p.id === id);
  },
  create: async (project: Omit<Project, 'id' | 'createdAt'>): Promise<Project> => {
    await delay(400);
    const newProject: Project = {
      ...project,
      id: String(mockProjects.length + 1),
      createdAt: new Date().toISOString(),
    };
    mockProjects.push(newProject);
    return newProject;
  },
  update: async (id: string, project: Partial<Project>): Promise<Project> => {
    await delay(400);
    const index = mockProjects.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Project not found');
    mockProjects[index] = { ...mockProjects[index], ...project };
    return mockProjects[index];
  },
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockProjects.findIndex(p => p.id === id);
    if (index !== -1) mockProjects.splice(index, 1);
  },
};

// Tickets
export const ticketService = {
  getAll: async (): Promise<Ticket[]> => {
    await delay(300);
    return [...mockTickets];
  },
  getByProject: async (projectId: string): Promise<Ticket[]> => {
    await delay(300);
    return mockTickets.filter(t => t.projectId === projectId);
  },
  getById: async (id: string): Promise<Ticket | undefined> => {
    await delay(200);
    return mockTickets.find(t => t.id === id);
  },
  create: async (ticket: Omit<Ticket, 'id' | 'key' | 'createdAt' | 'updatedAt'>): Promise<Ticket> => {
    await delay(400);
    const project = mockProjects.find(p => p.id === ticket.projectId);
    const projectTickets = mockTickets.filter(t => t.projectId === ticket.projectId);
    const newTicket: Ticket = {
      ...ticket,
      id: String(mockTickets.length + 1),
      key: `${project?.key || 'TKT'}-${projectTickets.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockTickets.push(newTicket);
    return newTicket;
  },
  update: async (id: string, ticket: Partial<Ticket>): Promise<Ticket> => {
    await delay(400);
    const index = mockTickets.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Ticket not found');
    mockTickets[index] = { 
      ...mockTickets[index], 
      ...ticket, 
      updatedAt: new Date().toISOString() 
    };
    return mockTickets[index];
  },
  updateStatus: async (id: string, status: TicketStatus): Promise<Ticket> => {
    return ticketService.update(id, { status });
  },
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockTickets.findIndex(t => t.id === id);
    if (index !== -1) mockTickets.splice(index, 1);
  },
};

// Comments
export const commentService = {
  getByTicket: async (ticketId: string): Promise<Comment[]> => {
    await delay(200);
    return mockComments.filter(c => c.ticketId === ticketId);
  },
  create: async (comment: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> => {
    await delay(300);
    const newComment: Comment = {
      ...comment,
      id: String(mockComments.length + 1),
      createdAt: new Date().toISOString(),
    };
    mockComments.push(newComment);
    return newComment;
  },
};

// Attachments
export const attachmentService = {
  getByTicket: async (ticketId: string): Promise<Attachment[]> => {
    await delay(200);
    return mockAttachments.filter(a => a.ticketId === ticketId);
  },
  upload: async (ticketId: string, file: File, uploadedBy: string): Promise<Attachment> => {
    await delay(500);
    const newAttachment: Attachment = {
      id: String(mockAttachments.length + 1),
      ticketId,
      name: file.name,
      url: URL.createObjectURL(file),
      size: file.size,
      type: file.type,
      uploadedBy,
      createdAt: new Date().toISOString(),
    };
    mockAttachments.push(newAttachment);
    return newAttachment;
  },
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockAttachments.findIndex(a => a.id === id);
    if (index !== -1) mockAttachments.splice(index, 1);
  },
};

// Stats
export const statsService = {
  getTicketStats: async (): Promise<TicketStats> => {
    await delay(400);
    const byStatus = mockTickets.reduce((acc, ticket) => {
      acc[ticket.status] = (acc[ticket.status] || 0) + 1;
      return acc;
    }, {} as Record<TicketStatus, number>);

    const byCompany = mockCompanies.map(company => ({
      companyId: company.id,
      companyName: company.name,
      count: mockTickets.filter(t => t.companyId === company.id).length,
    }));

    const byPriority = mockTickets.reduce((acc, ticket) => {
      acc[ticket.priority] = (acc[ticket.priority] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalTickets: mockTickets.length,
      byStatus: {
        todo: byStatus.todo || 0,
        inprogress: byStatus.inprogress || 0,
        done: byStatus.done || 0,
        backlog: byStatus.backlog || 0,
        notabug: byStatus.notabug || 0,
      },
      byCompany,
      byPriority: byPriority as Record<string, number>,
    };
  },
};
