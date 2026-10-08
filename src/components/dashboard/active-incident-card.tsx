'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, Clock, Eye, Lightbulb, ShieldAlert, ArrowRight, Power, Sparkles, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatUnattendedDuration } from '@/lib/utils';
import { useOperations } from '@/context/operations-context';
import { InterventionModal } from '@/components/rooms/intervention-modal';

export function ActiveIncidentCard() {
  const { incidents, getRoomById, dismissIncident, executeLightIntervention, isExecutingIntervention } = useOperations();
  const [modalOpen, setModalOpen] = useState(false);

  // Find the active incident (prioritizing A-204)
  const activeIncident = incidents.find((i) => i.status === 'active');

  if (!activeIncident) {
    return (
      <Card className="p-6 bg-slate-50/50 border-dashed border-slate-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">No Active Energy Incidents</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                All 10 monitored units across Block A are operating within baseline parameters.
              </p>
            </div>
          </div>
          <Badge variant="success" size="md">
            Baseline Nominal
          </Badge>
        </div>
      </Card>
    );
  }

  const room = getRoomById(activeIncident.roomId);
  const unattendedDurationFormatted = formatUnattendedDuration(room?.absenceSeconds ?? activeIncident.durationSeconds);

  return (
    <>
      <Card className="border-amber-300 bg-amber-50/30 overflow-hidden shadow-sm">
        {/* Incident Top Bar */}
        <div className="bg-amber-100/70 px-5 py-3 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-600" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-950">
              POTENTIAL ENERGY WASTE
            </span>
            <span className="text-xs font-mono text-amber-800">
              • #{activeIncident.id}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-amber-200/80 text-amber-900 border border-amber-300">
              Demo rule: unattended &gt; 10s
            </span>
            <Badge variant="warning" size="sm">
              Severity: Medium
            </Badge>
          </div>
        </div>

        {/* Incident Details & Telemetry */}
        <div className="p-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Key Signals & Why WATTOS Flagged This */}
            <div className="lg:col-span-2 space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                    {activeIncident.roomName}
                  </h2>
                  <span className="text-xs text-slate-500 font-medium">
                    Floor 2 • Block A Corridor
                  </span>
                </div>

                {/* Key Refined Signal Callouts */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      Presence
                    </div>
                    <div className="font-bold text-xs uppercase tracking-tight text-slate-900 mt-1">
                      NO DETECTED PRESENCE
                    </div>
                  </div>

                  <div className="bg-amber-50/80 p-3 rounded-lg border border-amber-300 shadow-2xs">
                    <div className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                      Light State
                    </div>
                    <div className="font-bold text-xs uppercase tracking-tight text-amber-950 mt-1">
                      LIGHT ON
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      Absence Telemetry
                    </div>
                    <div className="font-mono font-bold text-xs uppercase tracking-tight text-slate-900 mt-1">
                      {unattendedDurationFormatted}
                    </div>
                  </div>
                </div>
              </div>

              {/* WHY WATTOS FLAGGED THIS */}
              <div className="bg-white/90 p-4 rounded-lg border border-amber-200/80 shadow-2xs space-y-1.5">
                <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  WHY WATTOS FLAGGED THIS
                </span>
                <p className="text-xs font-medium text-slate-800 leading-relaxed">
                  &ldquo;No detected presence while the light remained active beyond the configured threshold.&rdquo;
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                  Sensor correlation detected zero motion inside {activeIncident.roomName} while the lighting circuit continues drawing power. Operator intervention is recommended to eliminate preventable energy waste.
                </p>
              </div>
            </div>

            {/* Right 1 Col: Operator Actions & Recommendation */}
            <div className="flex flex-col justify-between p-5 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-4">
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                  Recommended Intervention
                </span>
                <p className="text-sm text-slate-900 font-bold mt-1">
                  Remote Light Shutdown
                </p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Operator maintains full authorization. Execution triggers an encrypted relay command and awaits physical sensor verification.
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setModalOpen(true)}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs justify-between shadow-sm h-10"
                >
                  <span className="flex items-center gap-1.5">
                    <Power className="w-3.5 h-3.5" />
                    REVIEW &amp; SWITCH OFF
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>

                <div className="flex items-center gap-2">
                  <Link href={`/rooms/${activeIncident.roomId}`} className="flex-1 block">
                    <Button variant="outline" size="sm" className="w-full text-xs text-slate-700">
                      View Diagnostics
                    </Button>
                  </Link>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-400 hover:text-slate-700 text-xs px-2"
                    onClick={() => dismissIncident(activeIncident.id)}
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Confirmation Modal for Remote Light Shutdown */}
      <InterventionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        roomId={activeIncident.roomId}
        roomName={activeIncident.roomName}
        onConfirm={async () => {
          await executeLightIntervention(activeIncident.roomId);
          setModalOpen(false);
        }}
        isLoading={isExecutingIntervention}
      />
    </>
  );
}
