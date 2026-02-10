import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface NeuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function NeuButton({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: NeuButtonProps) {
  const variants = {
    primary: 'bg-gradient-primary text-primary-foreground hover:opacity-90',
    secondary: 'bg-secondary text-secondary-foreground',
    danger: 'bg-destructive text-destructive-foreground hover:opacity-90',
    ghost: 'bg-transparent hover:bg-muted',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };

  return (
    <button
      className={cn(
        'neu-button inline-flex items-center justify-center gap-2 font-medium',
        variants[variant],
        sizes[size],
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}