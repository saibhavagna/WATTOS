import React from 'react';
import { Info, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './badge';

interface SimulationDisclaimerProps {
  className?: string;
  variant?: 'banner' | 'tag' | 'inline';
}

export function SimulationDisclaimer({ className, variant = 'tag' }: SimulationDisclaimerProps) {
  if (variant === 'tag') {
    return (
      <Badge variant="simulated" className={cn('gap-1', className)}>
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
        SIMULATED DATA
      </Badge>
    );
  }

  if (variant === 'banner') {
    return (
      <div
        className={cn(
          'flex items-start sm:items-center gap-3 p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-lg text-indigo-900 text-xs',
          className
        )}
      >
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5 sm:mt-0" />
        <div className="flex-1">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-indigo-700 mr-2">
            Simulation Mode:
          </span>
          <span>
            Power, demand, and energy metrics are currently simulated for demonstration. The physical prototype node actively monitors <strong>Presence</strong>, <strong>Light State</strong>, and executes <strong>Verified Remote Shutdown</strong>.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-mono', className)}>
      <AlertCircle className="w-3.5 h-3.5 text-indigo-500" />
      <span>[SIMULATED ANALYTICS]</span>
    </div>
  );
}
