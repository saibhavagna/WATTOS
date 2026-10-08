'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { SimulationDisclaimer } from '@/components/ui/simulation-disclaimer';
import { Badge } from '@/components/ui/badge';
import { SIMULATED_POWER_PROFILES, SIMULATED_ROOM_CONSUMPTION } from '@/lib/mock-data';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import {
  BarChart3,
  TrendingDown,
  AlertTriangle,
  Clock,
  Zap,
  Info,
  Building,
  CheckCircle2,
} from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-in fade-in max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Facility Energy Analytics
            </h1>
            <SimulationDisclaimer variant="tag" />
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Campus Operations / Block A • Aggregated demand profiles, room breakdowns, and operational waste patterns
          </p>
        </div>
      </div>

      {/* Prominent Honesty / Safety Disclaimer Banner */}
      <SimulationDisclaimer variant="banner" />

      {/* Top Level Simulated Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 bg-white border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Current Simulated Load
          </span>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
            1.84 kW
          </div>
          <span className="text-[11px] text-slate-400 mt-0.5 block font-mono">
            [DEMO / SIMULATED]
          </span>
        </Card>

        <Card className="p-4 bg-white border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Today&apos;s Consumption
          </span>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
            28.6 kWh
          </div>
          <span className="text-[11px] text-slate-400 mt-0.5 block font-mono">
            vs 31.2 kWh yesterday
          </span>
        </Card>

        <Card className="p-4 bg-amber-50/50 border-amber-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider block">
            Estimated Waste
          </span>
          <div className="text-2xl font-bold font-mono text-amber-900 mt-1">
            4.8 kWh
          </div>
          <span className="text-[11px] text-amber-700 mt-0.5 block font-mono">
            16.7% preventable load
          </span>
        </Card>

        <Card className="p-4 bg-emerald-50/50 border-emerald-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider block">
            Interventions Verified
          </span>
          <div className="text-2xl font-bold font-mono text-emerald-900 mt-1">
            3 Today
          </div>
          <span className="text-[11px] text-emerald-700 mt-0.5 block font-mono">
            100% telemetry verified
          </span>
        </Card>
      </div>

      {/* Operational Insights Callout Box */}
      <Card className="border-slate-200 bg-slate-900 text-white shadow-2xs">
        <CardHeader className="pb-3 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              Operational Insights &amp; Pattern Recognition
            </CardTitle>
            <span className="text-[10px] font-mono text-slate-400 uppercase">
              Simulated Learning Engine
            </span>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs">
          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-1">
            <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Most Frequent Incidents</span>
            </div>
            <p className="text-slate-200 text-sm font-bold font-mono pt-1">
              Room A-204 (3 incidents this week)
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Occupants frequently leave for evening mess without switching off overhead lights.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>Peak Simulated Demand Window</span>
            </div>
            <p className="text-slate-200 text-sm font-bold font-mono pt-1">
              18:00 – 21:00 (Evening peak)
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Corresponds with return from classes and study hours across Block A.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-1">
            <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>Recommended Threshold</span>
            </div>
            <p className="text-slate-200 text-sm font-bold font-mono pt-1">
              Demo rule: unattended &gt; 10s
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Eliminates false alarms during demo while catching sustained unoccupied lighting waste.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simulated Load Curve */}
        <Card className="border-slate-200 shadow-2xs">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">
                Simulated 24-Hour Load Curve vs Baseline
              </CardTitle>
              <SimulationDisclaimer variant="tag" />
            </div>
            <p className="text-xs text-slate-500">
              Hourly power demand profile (kW)
            </p>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SIMULATED_POWER_PROFILES} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white p-2.5 rounded shadow-md text-xs font-mono">
                            <p className="font-semibold text-slate-300">{label}</p>
                            <p className="text-emerald-400">Load: {payload[0]?.value} kW</p>
                            <p className="text-slate-400">Baseline: {payload[1]?.value} kW</p>
                            <p className="text-[10px] text-slate-400 mt-1 uppercase">[DEMO / SIMULATED]</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="simulatedLoadKw"
                    stroke="#059669"
                    fill="#d1fae5"
                    strokeWidth={2}
                    name="Simulated Load (kW)"
                  />
                  <Area
                    type="monotone"
                    dataKey="baselineKw"
                    stroke="#64748b"
                    fill="#f1f5f9"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    name="Baseline (kW)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Room Level Simulated Consumption Breakdown */}
        <Card className="border-slate-200 shadow-2xs">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">
                Room-Level Simulated Consumption (kWh)
              </CardTitle>
              <SimulationDisclaimer variant="tag" />
            </div>
            <p className="text-xs text-slate-500">
              Identifies chronic waste sources across 10 units
            </p>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SIMULATED_ROOM_CONSUMPTION} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="room" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white p-2.5 rounded shadow-md text-xs font-mono">
                            <p className="font-semibold text-slate-300">Room {label}</p>
                            <p className="text-emerald-400">Simulated: {payload[0]?.value} kWh</p>
                            <p className="text-[10px] text-slate-400 mt-1 uppercase">[DEMO / SIMULATED]</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar
                    dataKey="consumptionKwh"
                    fill="#059669"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
