'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useOperations } from '@/context/operations-context';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { VerificationPanel } from '@/components/rooms/verification-panel';
import { InterventionModal } from '@/components/rooms/intervention-modal';
import { formatUnattendedDuration, formatRelativeTime } from '@/lib/utils';
import {
  ArrowLeft,
  Eye,
  Lightbulb,
  Clock,
  Radio,
  Power,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  History,
  Activity,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export default function RoomDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params?.id as string;
  const roomId = rawId ? decodeURIComponent(rawId).toUpperCase() : 'A-204';

  const {
    getRoomById,
    incidents,
    interventions,
    executeLightIntervention,
    isExecutingIntervention,
    toggleRoomPresence,
    toggleRoomLight,
    triggerWasteScenario,
  } = useOperations();

  const [modalOpen, setModalOpen] = useState(false);

  const room = getRoomById(roomId) || {
    id: roomId,
    name: `Room ${roomId}`,
    floor: 2,
    block: 'Block A',
    campus: 'Campus Operations',
    presence: false,
    light: true,
    absenceSeconds: 15,
    status: 'potential_waste' as const,
    deviceOnline: true,
    deviceId: `esp32-${roomId.toLowerCase()}`,
    hasIncident: true,
  };

  const isWaste = room.status === 'potential_waste' || (room.light && !room.presence && room.absenceSeconds >= 10);
  const activeIncident = incidents.find(
    (i) => i.roomId.toLowerCase() === roomId.toLowerCase() && i.status === 'active'
  );
  const roomInterventions = interventions.filter(
    (i) => i.roomId.toLowerCase() === roomId.toLowerCase()
  );
  const latestIntervention = roomInterventions[0];

  const handleConfirmShutdown = async () => {
    await executeLightIntervention(roomId);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in max-w-5xl mx-auto">
      {/* Back navigation & Room Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="outline" size="sm" className="h-8 px-2.5 text-xs text-slate-600">
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Console
            </Button>
          </Link>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {room.name}
              </h1>
              {isWaste ? (
                <Badge variant="warning" size="md" className="gap-1 animate-pulse">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  Potential Energy Waste
                </Badge>
              ) : room.presence ? (
                <Badge variant="success" size="md">
                  Occupied (Nominal)
                </Badge>
              ) : (
                <Badge variant="neutral" size="md">
                  Unoccupied (Normal)
                </Badge>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Campus Operations • Block A • Floor {room.floor}
            </p>
          </div>
        </div>

        {/* Live hardware node ping */}
        <div className="flex items-center gap-2 text-xs font-mono bg-slate-100 px-3 py-1.5 rounded border border-slate-200">
          <Radio className="w-3.5 h-3.5 text-emerald-600" />
          <span className="text-slate-700">{room.deviceId}</span>
          <span className="text-slate-400">•</span>
          <span className="text-emerald-700 font-semibold">Online</span>
        </div>
      </div>

      {/* Verified Interventions Banner (if recently executed) */}
      {latestIntervention && latestIntervention.status === 'verified' && !isWaste && (
        <VerificationPanel intervention={latestIntervention} />
      )}

      {/* Main Operational Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live Signals & Diagnosis */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: LIVE SIGNALS */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-700" />
                  LIVE SIGNALS
                </CardTitle>
                <p className="text-xs text-slate-500">
                  Direct telemetry from ESP32 infrared &amp; optical sensors
                </p>
              </div>
              <span className="text-[10px] font-mono text-slate-400 animate-ops-pulse">
                ● STREAMING
              </span>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* Presence */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-slate-500 text-[11px] flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    Presence
                  </div>
                  <div className="mt-1 font-bold text-sm text-slate-900">
                    {room.presence ? 'Detected' : 'Not detected'}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">IR Proximity</span>
                </div>

                {/* Light State */}
                <div
                  className={`p-3 rounded-lg border ${
                    room.light
                      ? 'bg-amber-50 border-amber-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div
                    className={`text-[11px] flex items-center gap-1 ${
                      room.light ? 'text-amber-800' : 'text-slate-500'
                    }`}
                  >
                    <Lightbulb
                      className={`w-3.5 h-3.5 ${
                        room.light ? 'text-amber-600 fill-amber-500' : 'text-slate-400'
                      }`}
                    />
                    Light state
                  </div>
                  <div
                    className={`mt-1 font-bold text-sm ${
                      room.light ? 'text-amber-900' : 'text-slate-700'
                    }`}
                  >
                    {room.light ? 'ON' : 'OFF'}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Relay State</span>
                </div>

                {/* Absence Duration */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-slate-500 text-[11px] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    Absence Duration
                  </div>
                  <div className="mt-1 font-bold font-mono text-xs text-slate-900 truncate">
                    {formatUnattendedDuration(room.absenceSeconds)}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Demo: &gt;10s</span>
                </div>

                {/* Device Health */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-slate-500 text-[11px] flex items-center gap-1">
                    <Radio className="w-3.5 h-3.5 text-emerald-600" />
                    Device Node
                  </div>
                  <div className="mt-1 font-bold text-sm text-emerald-700">
                    Online
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">ESP32 Bridge</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: DIAGNOSIS / WHY WATTOS FLAGGED THIS */}
          <Card
            className={
              isWaste
                ? 'border-amber-300 bg-amber-50/30'
                : 'border-slate-200 bg-white'
            }
          >
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <AlertTriangle
                  className={`w-4 h-4 ${
                    isWaste ? 'text-amber-600' : 'text-slate-400'
                  }`}
                />
                WHY WATTOS FLAGGED THIS
              </CardTitle>
              {isWaste && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-200/70 text-amber-900 border border-amber-300">
                  Demo rule: unattended &gt; 10s
                </span>
              )}
            </CardHeader>
            <CardContent>
              {isWaste ? (
                <div className="space-y-2">
                  <blockquote className="border-l-4 border-amber-500 pl-3 py-1 text-sm font-medium text-amber-950 bg-amber-100/50 rounded-r">
                    &ldquo;No detected presence while the light remained active beyond the configured threshold.&rdquo;
                  </blockquote>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    Sensor correlation detected zero presence inside {room.name} while the lighting circuit continues drawing power. Operator intervention is recommended to eliminate preventable energy waste.
                  </p>
                </div>
              ) : room.presence ? (
                <p className="text-xs text-slate-600">
                  Room is occupied and operating normally. Energy usage aligns with active occupancy.
                </p>
              ) : (
                <p className="text-xs text-slate-600">
                  Room is unoccupied with lighting fixture safely turned OFF. Zero detected energy waste.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Section: Operational Event History */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <History className="w-4 h-4 text-slate-500" />
                Interventions &amp; Verification Audit Log
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              {roomInterventions.length === 0 ? (
                <p className="text-slate-400 italic">No interventions logged for {room.name}.</p>
              ) : (
                roomInterventions.map((intv) => (
                  <div
                    key={intv.id}
                    className="p-3 rounded bg-slate-50 border border-slate-200 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-semibold text-slate-800">{intv.action}</span>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        {intv.operator} • Telemetry Latency {intv.verificationTelemetry.latencyMs}ms
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="success" size="sm">
                        ✓ Verified
                      </Badge>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                        {formatRelativeTime(intv.timestamp)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Col: Recommended Action & Control Panel */}
        <div className="space-y-6">
          {/* Section 3: RECOMMENDED ACTION */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Power className="w-4 h-4 text-emerald-700" />
                RECOMMENDED ACTION
              </CardTitle>
              <p className="text-xs text-slate-500">
                Operator-authorized intervention protocol
              </p>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
              {isWaste ? (
                <div className="space-y-3">
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-950">
                    <p className="font-semibold">Action:</p>
                    <p className="mt-0.5 text-amber-900 font-bold">
                      Switch off the room light.
                    </p>
                    <p className="mt-2 text-[11px] text-amber-800">
                      <strong>Reason:</strong> The room appears unoccupied while the light remains active.
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setModalOpen(true)}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md gap-2 h-11"
                  >
                    <Power className="w-4 h-4" />
                    <span>SWITCH OFF LIGHT</span>
                  </Button>

                  <p className="text-[11px] text-slate-400 text-center">
                    Requires confirmation. Light shutdown will be verified by node sensor.
                  </p>
                </div>
              ) : room.light ? (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">
                    Room is currently occupied with active lighting. Manual override is available if necessary.
                  </p>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => setModalOpen(true)}
                    className="w-full text-slate-700 text-xs"
                  >
                    <Power className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                    Manual Light Override
                  </Button>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <p className="text-xs font-semibold text-emerald-950">
                    Nominal State Verified
                  </p>
                  <p className="text-[11px] text-emerald-800">
                    No active energy intervention required for this unit.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Hackathon Interactive Sandbox Controls */}
          <Card className="border-slate-200 bg-slate-50/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                Live Demo Simulation Controls
              </CardTitle>
              <p className="text-[11px] text-slate-500">
                Quickly toggle sensor states to test detection rules
              </p>
            </CardHeader>
            <CardContent className="space-y-2 pt-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded bg-white border border-slate-200">
                <span className="text-slate-700">Presence Sensor:</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleRoomPresence(roomId)}
                  className="h-7 text-xs"
                >
                  {room.presence ? 'Simulate Departure' : 'Simulate Entry'}
                </Button>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-white border border-slate-200">
                <span className="text-slate-700">Light Relay:</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleRoomLight(roomId)}
                  className="h-7 text-xs"
                >
                  {room.light ? 'Toggle Light OFF' : 'Toggle Light ON'}
                </Button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => triggerWasteScenario(roomId)}
                className="w-full text-amber-800 hover:bg-amber-100 text-xs mt-2"
              >
                Trigger Waste Event on {room.name}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Intervention Confirmation Dialog */}
      <InterventionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        roomId={roomId}
        roomName={room.name}
        onConfirm={handleConfirmShutdown}
        isLoading={isExecutingIntervention}
      />
    </div>
  );
}
