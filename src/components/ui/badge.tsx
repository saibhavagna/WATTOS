import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'neutral' | 'outline' | 'simulated';
  size?: 'sm' | 'md';
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-medium tracking-tight rounded-md transition-colors';

  const sizeStyles = {
    sm: 'px-1.5 py-0.5 text-[11px] leading-none',
    md: 'px-2 py-0.5 text-xs',
  };

  const variantStyles = {
    default: 'bg-slate-100 text-slate-800 border border-slate-200',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    warning: 'bg-amber-50 text-amber-900 border border-amber-200',
    danger: 'bg-red-50 text-red-800 border border-red-200',
    neutral: 'bg-slate-50 text-slate-600 border border-slate-200',
    outline: 'border border-slate-200 text-slate-700 bg-white',
    simulated: 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono text-[10px] tracking-wider uppercase',
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
