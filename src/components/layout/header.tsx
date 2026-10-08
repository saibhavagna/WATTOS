'use client';

import React from 'react';
import { useOperations } from '@/context/operations-context';
import { Building, MapPin, Calendar, RotateCcw, AlertTriangle, Menu, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { deviceOnline, deviceLatencyMs, mockMode, resetDemoScenario, triggerWasteScenario, incidents } = useOperations();
  const activeCount = incidents.filter((i) => i.status === 'active').length;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Left: Mobile Toggle & Facility Context */}
      <div className="flex items-center gap-3 sm:gap-6">
        {onMenuToggle && (
          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-md hover:bg-slate-100 text-slate-600 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-2 sm:gap-4 divide-x divide-slate-200 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-medium text-slate-800">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="hidden sm:inline text-slate-500">Facility:</span>
            <span className="font-semibold text-slate-900">Campus Operations</span>
          </div>

          <div className="pl-2 sm:pl-4 flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="hidden sm:inline text-slate-500">Zone:</span>
            <span className="font-medium text-slate-800">Block A</span>
          </div>

          <div className="hidden lg:flex pl-4 items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Today</span>
          </div>
        </div>
      </div>

      {/* Right: Refined Top Status Bar & Quick Actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Bridge Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900 text-white text-[11px] font-mono shadow-xs">
          <span
            className={`w-2 h-2 rounded-full ${
              deviceOnline ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'
            }`}
          />
          <span className="font-semibold tracking-wide uppercase">
            {mockMode ? 'DEMO MODE' : 'LIVE'}
          </span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-300">
            {mockMode ? 'LOCAL BRIDGE' : 'ESP32 BRIDGE'}
          </span>
          <span className="text-emerald-400 hidden sm:inline pl-1 border-l border-slate-700">
            {deviceOnline ? `${deviceLatencyMs}ms` : 'ERR'}
          </span>
        </div>

        {/* Quick Demo Controls for Hackathon Presenters */}
        <div className="flex items-center gap-1.5">
          {activeCount === 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => triggerWasteScenario('A-204')}
              className="text-amber-800 border-amber-300 bg-amber-50 hover:bg-amber-100 text-xs h-8"
              title="Simulate unoccupied light waste in Room A-204"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mr-1" />
              <span className="hidden sm:inline">Simulate Waste</span>
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={resetDemoScenario}
            className="text-slate-500 hover:text-slate-800 h-8 px-2"
            title="Reset demo state to initial active incident"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline ml-1 text-xs">Reset Demo</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
