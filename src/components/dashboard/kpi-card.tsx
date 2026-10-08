import React, { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface KpiCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: ReactNode;
  statusColor?: 'emerald' | 'amber' | 'slate' | 'red';
  isSimulated?: boolean;
}

export function KpiCard({
  label,
  value,
  subtext,
  icon,
  statusColor = 'slate',
  isSimulated = false,
}: KpiCardProps) {
  const colorMap = {
    emerald: 'text-emerald-700 bg-emerald-50 border-emerald-100',
    amber: 'text-amber-800 bg-amber-50 border-amber-200',
    slate: 'text-slate-800 bg-slate-50 border-slate-200',
    red: 'text-red-700 bg-red-50 border-red-200',
  };

  return (
    <Card className="p-4 relative overflow-hidden transition-all hover:border-slate-300">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {label}
            </span>
            {isSimulated && (
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">
                SIM
              </span>
            )}
          </div>
          <div className="text-2xl font-bold tracking-tight text-slate-900 mt-1 font-mono">
            {value}
          </div>
          {subtext && (
            <p className="text-xs text-slate-500 mt-0.5">{subtext}</p>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              'w-9 h-9 rounded-md flex items-center justify-center border shrink-0',
              colorMap[statusColor]
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
