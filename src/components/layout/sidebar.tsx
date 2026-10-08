'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  DoorClosed,
  AlertTriangle,
  Zap,
  BarChart3,
  Settings,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import { useOperations } from '@/context/operations-context';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function Sidebar() {
  const pathname = usePathname();
  const { incidents, deviceOnline } = useOperations();

  const activeIncidentsCount = incidents.filter((i) => i.status === 'active').length;

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Hostel Blocks', href: '/dashboard', icon: Building2 },
    { label: 'Rooms', href: '/rooms', icon: DoorClosed },
    {
      label: 'Incidents',
      href: '/incidents',
      icon: AlertTriangle,
      badge: activeIncidentsCount > 0 ? activeIncidentsCount : undefined,
      badgeVariant: 'warning' as const,
    },
    { label: 'Interventions', href: '/interventions', icon: Zap },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 h-screen bg-slate-900 text-slate-100 flex flex-col justify-between border-r border-slate-800 shrink-0 sticky top-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded bg-emerald-600 flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-emerald-500 transition-colors">
            W
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-white text-base">WATTOS</span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                v1.0
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide">
              Energy Operations
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Facilities Operations
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-emerald-700/20 text-emerald-400 border border-emerald-600/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn('w-4 h-4', isActive ? 'text-emerald-400' : 'text-slate-400')} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <Badge
                  variant={item.badgeVariant || 'neutral'}
                  size="sm"
                  className={isActive ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : ''}
                >
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        })}

        <div className="pt-6 px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          System
        </div>
        <Link
          href="/dashboard#settings"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <Settings className="w-4 h-4 text-slate-500" />
          <span>Settings</span>
        </Link>
      </div>

      {/* Operator Profile Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <Radio className={cn('w-3.5 h-3.5', deviceOnline ? 'text-emerald-400' : 'text-red-400')} />
            <span className="text-slate-400">Device Node</span>
          </div>
          <span className={cn('font-mono text-[11px]', deviceOnline ? 'text-emerald-400' : 'text-red-400')}>
            {deviceOnline ? 'Connected' : 'Offline'}
          </span>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">Hostel Warden</p>
            <p className="text-[11px] text-slate-400 truncate">Hostel Administrator</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-500" title="Online" />
        </div>
      </div>
    </aside>
  );
}
