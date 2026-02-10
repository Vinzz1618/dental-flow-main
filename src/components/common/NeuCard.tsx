import { cn } from '@/lib/utils';
import { CSSProperties, ReactNode } from 'react';

interface NeuCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}

export function NeuCard({ children, className, hover = false, onClick, style }: NeuCardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={cn(
        'neu-card p-6',
        hover && 'neu-card-hover cursor-pointer',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}