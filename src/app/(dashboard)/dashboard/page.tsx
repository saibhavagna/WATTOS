'use client';

import React from 'react';
import Link from 'next/link';
import { useOperations } from '@/context/operations-context';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { ActiveIncidentCard } from '@/components/dashboard/active-incident-card';
import { RoomGridCard } from '@/components/dashboard/room-grid-card';
import { SimulatedPowerWidget } from '@/components/dashboard/simulated-power-widget';
import { PhysicalPrototypeCard } from '@/components/dashboard/physical-prototype-card';
import { VerificationPanel } from '@/components/rooms/verification-panel';
import {
  AlertTriangle,
  DoorClosed,
  Zap,
  Radio,
  ArrowRight,
  ShieldCheck,
  Building,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function DashboardPage() {
  const { rooms, incidents, interventions, facilityStats, lastVerifiedIntervention } = useOperations();

  const activeIncidents = incidents.filter((i) => i.status === 'active');
  const recentInterventions = interventions.slice(0, 3);

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Page Title & Facility Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Campus Operations / Block A
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-900 text-white font-medium">
              Floor 2
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Energy Operations Console • <span className="text-emerald-700 font-semibold font-mono">DETECT → UNDERSTAND → INTERVENE → VERIFY</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/rooms">
            <Button variant="outline" size="sm" className="text-xs text-slate-700">
              View All 10 Rooms
            </Button>
          </Link>
          <Link href="/incidents">
            <Button
              variant={activeIncidents.length > 0 ? 'primary' : 'secondary'}
              size="sm"
              className={`text-xs gap-1.5 ${
                activeIncidents.length > 0
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : ''
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Incidents ({activeIncidents.length})</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Active Incidents"
          value={facilityStats.activeIncidentsCount}
          subtext={activeIncidents.length > 0 ? 'Action required on A-204' : 'All rooms nominal'}
          statusColor={activeIncidents.length > 0 ? 'amber' : 'emerald'}
          icon={<AlertTriangle className="w-5 h-5" />}
        />

        <KpiCard
          label="Rooms Monitored"
          value={facilityStats.roomsMonitoredCount}
          subtext="Block A corridor • Floor 2"
          statusColor="slate"
          icon={<DoorClosed className="w-5 h-5" />}
        />

        <KpiCard
          label="Interventions Verified"
          value={facilityStats.interventionsTodayCount}
          subtext="Closed-loop telemetry verified"
          statusColor="emerald"
          icon={<Zap className="w-5 h-5" />}
        />

        <KpiCard
          label="Prototype Node"
          value={facilityStats.deviceStatus === 'online' ? 'Online' : 'Offline'}
          subtext="ESP32 telemetry handshake active"
          statusColor={facilityStats.deviceStatus === 'online' ? 'emerald' : 'red'}
          icon={<Radio className="w-5 h-5" />}
        />
      </div>

      {/* Live Verified Confirmation Banner if an intervention just completed */}
      {lastVerifiedIntervention && (
        <div className="space-y-2">
          <VerificationPanel intervention={lastVerifiedIntervention} />
        </div>
      )}

      {/* Active Incident Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Critical Incident Queue
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Demo rule: unattended &gt; 10s
          </span>
        </div>
        <ActiveIncidentCard />
      </div>

      {/* Physical Prototype Live Connection Card */}
      <PhysicalPrototypeCard />

      {/* 10-Room Scalability Monitoring Directory */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Hostel Block A — Floor 2 Operations Directory
              </h2>
              <span className="text-[11px] text-slate-500 font-mono">
                [Room → Floor → Building Scalability]
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Live operational telemetry across all 10 monitored dormitory units.
            </p>
          </div>
          <Link
            href="/rooms"
            className="text-xs text-emerald-700 hover:text-emerald-900 font-medium inline-flex items-center gap-1"
          >
            Manage Directory
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {rooms.map((room) => (
            <RoomGridCard key={room.id} room={room} />
          ))}
        </div>
      </div>

      {/* Simulated Facility Power Profile & Waste Estimation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <div className="lg:col-span-2">
          <SimulatedPowerWidget />
        </div>

        {/* Recent Verified Interventions Audit Stream */}
        <Card className="border-slate-200 flex flex-col justify-between shadow-2xs">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-900">
                Verified Interventions Log
              </CardTitle>
              <Link
                href="/interventions"
                className="text-xs text-emerald-700 hover:text-emerald-900 font-medium"
              >
                View all
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              Audit trail with physical telemetry proof
            </p>
          </CardHeader>

          <CardContent className="space-y-3 flex-1">
            {recentInterventions.length === 0 ? (
              <div className="text-xs text-slate-400 text-center py-6">
                No interventions executed today.
              </div>
            ) : (
              recentInterventions.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">
                      {item.roomName}
                    </span>
                    <span className="text-[10px] text-emerald-800 font-mono bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-semibold">
                      ✓ Verified
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600 text-[11px]">
                    <span className="font-medium">Light ON → Light OFF</span>
                    <span className="font-mono text-slate-400">
                      {item.verificationTelemetry.latencyMs}ms
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-100 font-mono">
                    <span>{item.operator}</span>
                    <span>{item.id}</span>
                  </div>
                </div>
              ))
            )}
          </CardContent>

          <div className="p-4 pt-0">
            <Link href="/interventions" className="w-full block">
              <Button variant="outline" size="sm" className="w-full text-xs text-slate-700">
                Full Verification History →
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
