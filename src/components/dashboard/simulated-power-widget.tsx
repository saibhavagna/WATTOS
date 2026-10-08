'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { SimulationDisclaimer } from '@/components/ui/simulation-disclaimer';
import { SIMULATED_POWER_PROFILES } from '@/lib/mock-data';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Zap, TrendingDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export function SimulatedPowerWidget() {
  return (
    <Card className="border-slate-200 shadow-2xs">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-bold text-slate-900">
              Block A — Power Demand Profile
            </CardTitle>
            <SimulationDisclaimer variant="tag" />
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Simulated 24-hour load curve vs baseline demand profile.
          </p>
        </div>

        <Link
          href="/analytics"
          className="text-xs text-emerald-700 hover:text-emerald-900 font-medium inline-flex items-center gap-1"
        >
          View Analytics
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="pt-2">
        {/* Metric summary badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
              Simulated Load
            </span>
            <span className="text-lg font-bold font-mono text-slate-900">
              1.84 kW
            </span>
          </div>

          <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
              Today (Simulated)
            </span>
            <span className="text-lg font-bold font-mono text-slate-900">
              28.6 kWh
            </span>
          </div>

          <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
              Yesterday
            </span>
            <span className="text-lg font-bold font-mono text-slate-600">
              31.2 kWh
            </span>
          </div>

          <div className="p-2.5 rounded bg-amber-50/70 border border-amber-200">
            <span className="text-[10px] font-semibold text-amber-800 uppercase tracking-wider block">
              Simulated Waste
            </span>
            <span className="text-lg font-bold font-mono text-amber-900">
              4.8 kWh
            </span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SIMULATED_POWER_PROFILES} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="wasteGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d97706" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 3]} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-900 text-white p-2.5 rounded shadow-md text-xs font-mono">
                        <p className="font-semibold text-slate-300">{label}</p>
                        <p className="text-emerald-400">Load: {payload[0]?.value} kW</p>
                        {payload[1] && <p className="text-amber-400">Waste: {payload[1]?.value} kW</p>}
                        <p className="text-[10px] text-slate-400 mt-1 uppercase">[DEMO / SIMULATED DATA]</p>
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
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#loadGradient)"
                name="Simulated Load (kW)"
              />
              <Area
                type="monotone"
                dataKey="wasteKw"
                stroke="#d97706"
                strokeWidth={1.5}
                strokeDasharray="3 3"
                fillOpacity={1}
                fill="url(#wasteGradient)"
                name="Potential Waste (kW)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block" />
              Simulated Load (kW)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
              Potential Waste (kW)
            </span>
          </div>
          <span className="font-mono text-indigo-600 text-[10px] font-semibold">
            DEMO / SIMULATED ANALYTICS
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
