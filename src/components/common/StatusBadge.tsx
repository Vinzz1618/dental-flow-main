import { cn } from '@/lib/utils';

type StatusType = 'pending' | 'ongoing' | 'completed' | 'active' | 'inactive' | 'waiting' | 'scheduled' | 'cancelled' | 'in-progress';

interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalizedStatus = status.toLowerCase().replace(' ', '-') as StatusType;
  
  const statusStyles: Record<StatusType, string> = {
    pending: 'bg-warning/20 text-warning border-warning/30',
    ongoing: 'bg-primary/20 text-primary border-primary/30',
    completed: 'bg-success/20 text-success border-success/30',
    active: 'bg-success/20 text-success border-success/30',
    inactive: 'bg-muted text-muted-foreground border-muted-foreground/30',
    waiting: 'bg-warning/20 text-warning border-warning/30',
    scheduled: 'bg-secondary text-secondary-foreground border-secondary-foreground/30',
    cancelled: 'bg-destructive/20 text-destructive border-destructive/30',
    'in-progress': 'bg-primary/20 text-primary border-primary/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border',
        'transition-all duration-200',
        statusStyles[normalizedStatus] || 'bg-muted text-muted-foreground',
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2" />
      {status}
    </span>
  );
}