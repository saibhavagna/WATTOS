'use client';

import React from 'react';
import Link from 'next/link';
import { useOperations } from '@/context/operations-context';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatRelativeTime, formatTimestamp } from '@/lib/utils';
import {
  Zap,
  CheckCircle2,
  Radio,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export default function InterventionsPage() {
  const { interventions, resetDemoScenario } = useOperations();

  return (
    <div className="space-y-6 animate-in fade-in max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Interventions &amp; Verification
            </h1>
            <Badge variant="success" size="sm">
              {interventions.length} Executed
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Verified shutdown audit trail • Demonstrating SEE → INVESTIGATE → ACT → VERIFY
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={resetDemoScenario}
            className="text-xs text-slate-600 gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset State
          </Button>
        </div>
      </div>

      {/* Principle Callout */}
      <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-emerald-900">The WATTOS Verification Standard</p>
            <p className="text-emerald-800 text-[11px] mt-0.5">
              An intervention is never marked complete until the hardware node sensor acknowledges the physical state change.
            </p>
          </div>
        </div>

        <span className="font-mono text-[11px] text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded border border-emerald-300 shrink-0">
          CLOSED-LOOP INTEGRITY
        </span>
      </div>

      {/* Interventions Audit List */}
      <div className="space-y-4">
        {interventions.length === 0 ? (
          <Card className="p-8 text-center text-slate-400 italic">
            No interventions recorded yet today.
          </Card>
        ) : (
          interventions.map((intv) => (
            <Card key={intv.id} className="border-slate-200 overflow-hidden hover:border-slate-300 transition-all">
              <div className="p-5 space-y-4">
                {/* Header of the card */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/rooms/${intv.roomId}`}
                          className="font-bold text-slate-900 text-base hover:text-emerald-700 hover:underline"
                        >
                          {intv.roomName}
                        </Link>
                        <Badge variant="success" size="sm">
                          ✓ Verified
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {intv.action} • Log ID: {intv.id}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="font-mono">{formatTimestamp(intv.timestamp)}</span>
                    <span className="text-slate-300">•</span>
                    <span>{formatRelativeTime(intv.timestamp)}</span>
                  </div>
                </div>

                {/* 3 Columns: State Transition, Telemetry Handshake, Operator Signature */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {/* Transition */}
                  <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
                      Physical State Transition
                    </span>
                    <div className="flex items-center gap-2 font-semibold pt-1">
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-xs">
                        Light ON
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-xs">
                        Light OFF
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1">
                      Absence at trigger: {intv.beforeState.absenceDuration}
                    </p>
                  </div>

                  {/* Telemetry */}
                  <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1 font-mono">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block font-sans">
                      Hardware Telemetry Handshake
                    </span>
                    <div className="flex items-center gap-1.5 text-emerald-800 font-medium pt-1">
                      <Radio className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Node Ack Confirmed</span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      Roundtrip: {intv.verificationTelemetry.latencyMs}ms • Node: {intv.verificationTelemetry.nodeId}
                    </p>
                  </div>

                  {/* Operator */}
                  <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
                      Operator Authorization
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-800 font-semibold pt-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{intv.operator}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Target incident: {intv.incidentId}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
