import { cn } from '@/lib/utils';
import { TicketStatus, TicketPriority } from '@/types';

interface StatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

const statusLabels: Record<TicketStatus, string> = {
  todo: 'To Do',
  inprogress: 'In Progress',
  done: 'Done',
  backlog: 'Backlog',
  notabug: 'Not a Bug',
};

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        `status-badge-${status}`,
        className
      )}
    >
      {statusLabels[status]}
    </span>
  );
};

interface PriorityBadgeProps {
  priority: TicketPriority;
  className?: string;
}

const priorityConfig: Record<TicketPriority, { label: string; className: string }> = {
  critical: { label: 'Critical', className: 'bg-red-100 text-red-700' },
  high: { label: 'High', className: 'bg-orange-100 text-orange-700' },
  medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-700' },
  low: { label: 'Low', className: 'bg-green-100 text-green-700' },
};

export const PriorityBadge = ({ priority, className }: PriorityBadgeProps) => {
  const config = priorityConfig[priority];
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
};
