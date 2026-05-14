import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Slot } from '@radix-ui/react-slot';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
}

export function Button({ asChild, className = '', variant = 'primary', ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  const classes = [
    'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300',
    variant === 'primary' && 'bg-indigo-600 text-white shadow-soft hover:bg-indigo-700',
    variant === 'secondary' && 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white',
    variant === 'ghost' && 'bg-transparent text-slate-700 hover:text-indigo-600 dark:text-slate-200',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Comp className={classes} {...props} />;
}
