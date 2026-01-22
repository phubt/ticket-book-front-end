import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Ticket, TicketStatus } from '@/types';
import { ticketService } from '@/api/services';
import { StatusBadge, PriorityBadge } from '@/components/ui/status-badge';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';

interface KanbanBoardProps {
  tickets: Ticket[];
}

const columns: { status: TicketStatus; title: string }[] = [
  { status: 'backlog', title: 'Backlog' },
  { status: 'todo', title: 'To Do' },
  { status: 'inprogress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
];

const KanbanBoard = ({ tickets }: KanbanBoardProps) => {
  const queryClient = useQueryClient();

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: TicketStatus }) =>
      ticketService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });

  const handleDragStart = (e: React.DragEvent, ticketId: string) => {
    e.dataTransfer.setData('ticketId', ticketId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: TicketStatus) => {
    e.preventDefault();
    const ticketId = e.dataTransfer.getData('ticketId');
    updateStatusMutation.mutate({ id: ticketId, status });
  };

  const getTicketsByStatus = (status: TicketStatus) => {
    return tickets.filter((ticket) => ticket.status === status);
  };

  return (
    <div className="grid grid-cols-4 gap-4 h-[calc(100vh-280px)]">
      {columns.map((column) => (
        <div
          key={column.status}
          className="kanban-column"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, column.status)}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">{column.title}</h3>
            <span className="text-sm text-muted-foreground px-2 py-0.5 bg-background rounded">
              {getTicketsByStatus(column.status).length}
            </span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto scrollbar-thin">
            {getTicketsByStatus(column.status).map((ticket) => (
              <Link
                to={`/tickets/${ticket.id}`}
                key={ticket.id}
                draggable
                onDragStart={(e) => handleDragStart(e, ticket.id)}
                className="kanban-card block"
              >
                <div className="flex items-start justify-between mb-2">
                  <code className="text-xs text-muted-foreground">{ticket.key}</code>
                  <PriorityBadge priority={ticket.priority} />
                </div>
                <h4 className="text-sm font-medium text-foreground mb-3 line-clamp-2">
                  {ticket.title}
                </h4>
                <div className="flex items-center justify-between">
                  {ticket.assigneeId ? (
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-3 h-3 text-primary" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                      <User className="w-3 h-3 text-muted-foreground" />
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
