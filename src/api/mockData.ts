import { User, Company, Project, Ticket, Comment, Attachment } from '@/types';

export const mockCompanies: Company[] = [
  { id: '1', name: 'Acme Corp', domain: 'acme.com', createdAt: '2024-01-01' },
  { id: '2', name: 'TechStart Inc', domain: 'techstart.io', createdAt: '2024-01-15' },
  { id: '3', name: 'GlobalSoft', domain: 'globalsoft.com', createdAt: '2024-02-01' },
];

export const mockUsers: User[] = [
  { id: '1', email: 'admin@ticketflow.com', name: 'John Admin', role: 'admin', companyId: '1', createdAt: '2024-01-01' },
  { id: '2', email: 'agent@acme.com', name: 'Sarah Agent', role: 'agent', companyId: '1', createdAt: '2024-01-05' },
  { id: '3', email: 'client@techstart.io', name: 'Mike Client', role: 'client', companyId: '2', createdAt: '2024-01-10' },
  { id: '4', email: 'jane@globalsoft.com', name: 'Jane Developer', role: 'agent', companyId: '3', createdAt: '2024-02-01' },
];

export const mockProjects: Project[] = [
  { id: '1', name: 'Website Redesign', key: 'WEB', description: 'Complete website overhaul', companyId: '1', leadId: '2', createdAt: '2024-01-10' },
  { id: '2', name: 'Mobile App', key: 'MOB', description: 'iOS and Android app development', companyId: '1', leadId: '2', createdAt: '2024-01-15' },
  { id: '3', name: 'API Integration', key: 'API', description: 'Third-party API integrations', companyId: '2', leadId: '3', createdAt: '2024-02-01' },
  { id: '4', name: 'Cloud Migration', key: 'CLD', description: 'AWS cloud infrastructure', companyId: '3', leadId: '4', createdAt: '2024-02-10' },
];

export const mockTickets: Ticket[] = [
  { id: '1', key: 'WEB-1', title: 'Homepage banner not responsive', description: 'The banner on the homepage does not scale properly on mobile devices.', status: 'todo', priority: 'high', projectId: '1', assigneeId: '2', reporterId: '3', companyId: '1', createdAt: '2024-01-20', updatedAt: '2024-01-20' },
  { id: '2', key: 'WEB-2', title: 'Fix navigation menu on tablet', description: 'Navigation menu overlaps content on tablet view.', status: 'inprogress', priority: 'medium', projectId: '1', assigneeId: '2', reporterId: '1', companyId: '1', createdAt: '2024-01-21', updatedAt: '2024-01-22' },
  { id: '3', key: 'WEB-3', title: 'Add contact form validation', description: 'Implement client-side validation for the contact form.', status: 'done', priority: 'low', projectId: '1', reporterId: '2', companyId: '1', createdAt: '2024-01-22', updatedAt: '2024-01-25' },
  { id: '4', key: 'MOB-1', title: 'App crashes on startup iOS 17', description: 'Users report crashes when opening the app on iOS 17 devices.', status: 'inprogress', priority: 'critical', projectId: '2', assigneeId: '2', reporterId: '3', companyId: '1', createdAt: '2024-01-25', updatedAt: '2024-01-26' },
  { id: '5', key: 'MOB-2', title: 'Push notifications not working', description: 'Push notifications are not being delivered on Android.', status: 'backlog', priority: 'high', projectId: '2', reporterId: '1', companyId: '1', createdAt: '2024-01-26', updatedAt: '2024-01-26' },
  { id: '6', key: 'API-1', title: 'Rate limiting issues', description: 'API calls are being rate limited incorrectly.', status: 'todo', priority: 'high', projectId: '3', assigneeId: '3', reporterId: '3', companyId: '2', createdAt: '2024-02-05', updatedAt: '2024-02-05' },
  { id: '7', key: 'CLD-1', title: 'Database migration script fails', description: 'Migration script times out on large tables.', status: 'inprogress', priority: 'critical', projectId: '4', assigneeId: '4', reporterId: '4', companyId: '3', createdAt: '2024-02-15', updatedAt: '2024-02-16' },
  { id: '8', key: 'CLD-2', title: 'SSL certificate renewal', description: 'SSL certificates need to be renewed before expiry.', status: 'done', priority: 'medium', projectId: '4', assigneeId: '4', reporterId: '1', companyId: '3', createdAt: '2024-02-16', updatedAt: '2024-02-18' },
];

export const mockComments: Comment[] = [
  { id: '1', ticketId: '1', userId: '2', content: 'I\'ve started investigating this issue. It seems to be related to CSS media queries.', createdAt: '2024-01-21T10:00:00Z' },
  { id: '2', ticketId: '1', userId: '3', content: 'Please prioritize this as it affects mobile users.', createdAt: '2024-01-21T11:30:00Z' },
  { id: '3', ticketId: '4', userId: '2', content: 'Found the root cause - it\'s a memory leak in the initialization code.', createdAt: '2024-01-26T09:00:00Z' },
];

export const mockAttachments: Attachment[] = [
  { id: '1', ticketId: '1', name: 'screenshot-mobile.png', url: '/attachments/screenshot-mobile.png', size: 245000, type: 'image/png', uploadedBy: '3', createdAt: '2024-01-20T14:00:00Z' },
  { id: '2', ticketId: '4', name: 'crash-log.txt', url: '/attachments/crash-log.txt', size: 12400, type: 'text/plain', uploadedBy: '3', createdAt: '2024-01-25T16:00:00Z' },
];
