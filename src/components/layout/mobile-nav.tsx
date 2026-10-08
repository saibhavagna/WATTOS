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
  X,
  ShieldCheck,
} from 'lucide-react';
import { useOperations } from '@/context/operations-context';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const { incidents } = useOperations();
  const activeIncidentsCount = incidents.filter((i) => i.status === 'active').length;

  if (!isOpen) return null;

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Hostel Blocks', href: '/dashboard', icon: Building2 },
    { label: 'Rooms', href: '/rooms', icon: DoorClosed },
    {
      label: 'Incidents',
      href: '/incidents',
      icon: AlertTriangle,
      badge: activeIncidentsCount > 0 ? activeIncidentsCount : undefined,
    },
    { label: 'Interventions', href: '/interventions', icon: Zap },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-72 max-w-[80vw] bg-slate-900 text-slate-100 flex flex-col justify-between h-full p-4 shadow-xl z-10">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                W
              </div>
              <span className="font-bold tracking-tight text-white">WATTOS</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-emerald-700/20 text-emerald-400 border border-emerald-600/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <Badge variant="warning" size="sm">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">Hostel Warden</p>
            <p className="text-[11px] text-slate-400">Campus Operations / Block A</p>
          </div>
        </div>
      </div>
    </div>
  );
}
