import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

interface NeuInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const NeuInput = forwardRef<HTMLInputElement, NeuInputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'neu-input w-full px-4 py-3 text-foreground placeholder:text-muted-foreground',
            'focus:outline-none transition-all duration-200',
            error && 'ring-2 ring-destructive',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}
      </div>
    );
  }
);

NeuInput.displayName = 'NeuInput';