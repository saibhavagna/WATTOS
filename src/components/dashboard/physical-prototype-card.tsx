'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useOperations } from '@/context/operations-context';
import { Radio, Cpu, Eye, Lightbulb, ShieldCheck, Activity } from 'lucide-react';

export function PhysicalPrototypeCard() {
  const { deviceOnline, deviceLatencyMs, mockMode } = useOperations();

  return (
    <Card className="border-slate-200 shadow-2xs">
      <CardHeader className="pb-3 flex flex-row items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-emerald-600" />
            PHYSICAL PROTOTYPE
          </CardTitle>
          <Badge
            variant={deviceOnline ? 'success' : 'danger'}
            size="sm"
            className="font-mono text-[10px] tracking-wider"
          >
            {mockMode ? 'LOCAL BRIDGE' : 'LIVE TELEMETRY'}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>ESP32-Node-A204</span>
          <span className="text-slate-300">•</span>
          <span className="text-emerald-700 font-semibold">{deviceLatencyMs}ms</span>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
              Sensor
            </span>
            <div className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              IR Proximity
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
              Controller
            </span>
            <div className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-slate-500" />
              ESP32 Microcontroller
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
              Managed Load
            </span>
            <div className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-slate-500" />
              Room Light Fixture
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-50/50 border border-amber-200">
            <span className="text-[10px] font-semibold text-amber-800 uppercase tracking-wider block">
              Detection Rule
            </span>
            <div className="font-semibold text-amber-950 mt-0.5 text-[11px] font-mono">
              No presence + light ON &gt; 10s
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
