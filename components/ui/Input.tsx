import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="font-label text-xs uppercase tracking-widest mb-2 block text-primary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'bg-transparent border-b border-outline p-0 pb-2 focus:ring-0 focus:border-primary text-sm tracking-wide w-full transition-colors',
            error && 'border-error focus:border-error',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-error text-xs mt-1 tracking-wide">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
