import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type Priority = 'low' | 'medium' | 'high' | 'urgent';

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
}

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  low: {
    label: 'Low',
    className: 'bg-muted text-muted-foreground',
  },
  medium: {
    label: 'Medium',
    className: 'bg-primary/10 text-primary',
  },
  high: {
    label: 'High',
    className: 'bg-warning/10 text-warning',
  },
  urgent: {
    label: 'Urgent',
    className: 'bg-destructive/10 text-destructive',
  },
};

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, className }) => {
  const config = priorityConfig[priority];

  return (
    <Badge variant="outline" className={cn(config.className, 'border-0', className)}>
      {config.label}
    </Badge>
  );
};

export { PriorityBadge };
