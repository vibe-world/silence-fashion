import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'px-12 py-5 font-label text-xs uppercase tracking-widest transition-colors duration-300',
          variant === 'primary' &&
            'bg-primary text-on-primary hover:bg-primary-fixed',
          variant === 'secondary' &&
            'bg-surface border border-outline-variant/20 text-primary hover:border-outline-variant/40',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
