import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { statsService, ticketService, projectService } from '@/api/services';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge, PriorityBadge } from '@/components/ui/status-badge';
import { Link } from 'react-router-dom';
import { Ticket, Users, Building2, FolderKanban, ArrowRight, Clock } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user } = useAuth();

  const { data: stats } = useQuery({
    queryKey: ['ticketStats'],
    queryFn: statsService.getTicketStats,
  });

  const { data: tickets } = useQuery({
    queryKey: ['tickets'],
    queryFn: ticketService.getAll,
  });

  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: projectService.getAll,
  });

  const recentTickets = tickets?.slice(0, 5) || [];

  const statCards = [
    { label: 'Total Tickets', value: stats?.totalTickets || 0, icon: Ticket, color: 'text-primary' },
    { label: 'In Progress', value: stats?.byStatus.inprogress || 0, icon: Clock, color: 'text-status-inprogress' },
    { label: 'Projects', value: projects?.length || 0, icon: FolderKanban, color: 'text-chart-4' },
    { label: 'Completed', value: stats?.byStatus.done || 0, icon: Ticket, color: 'text-status-done' },
  ];

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {user?.name}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Tickets */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Tickets</CardTitle>
              <Link 
                to="/tickets" 
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTickets.map((ticket) => (
                  <Link
                    key={ticket.id}
                    to={`/tickets/${ticket.id}`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">{ticket.key}</span>
                        <span className="text-sm font-medium text-foreground truncate">{ticket.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {format(new Date(ticket.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <StatusBadge status={ticket.status} />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Status Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Status Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats && Object.entries(stats.byStatus).map(([status, count]) => {
                  const total = stats.totalTickets || 1;
                  const percentage = Math.round((count / total) * 100);
                  return (
                    <div key={status} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <StatusBadge status={status as any} />
                        <span className="text-sm text-muted-foreground">{count} tickets</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full status-badge-${status}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
