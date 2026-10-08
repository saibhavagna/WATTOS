import React from 'react';
import { CheckCircle2, Radio, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Intervention } from '@/types/operations';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

interface VerificationPanelProps {
  intervention: Intervention;
}

export function VerificationPanel({ intervention }: VerificationPanelProps) {
  return (
    <Card className="border-emerald-300 bg-emerald-50/40 p-5 overflow-hidden shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-emerald-950">
                INTERVENTION VERIFIED
              </h3>
              <Badge variant="success" size="sm">
                ✓ Executed
              </Badge>
            </div>
            <p className="text-xs text-emerald-800 mt-0.5">
              {intervention.roomName} • {intervention.action}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-900 bg-emerald-100/70 px-3 py-1.5 rounded border border-emerald-200">
          <Clock className="w-3.5 h-3.5 text-emerald-700" />
          <span>{formatRelativeTime(intervention.timestamp)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs">
        {/* Before vs After */}
        <div className="p-3 bg-white rounded border border-emerald-200/80 space-y-1">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
            State Transition
          </span>
          <div className="flex items-center gap-2 text-slate-800 font-medium pt-1">
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-xs">
              Light ON
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-xs">
              Light OFF
            </span>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            Presence: {intervention.afterState.presence ? 'Detected' : 'Not detected'}
          </p>
        </div>

        {/* Verification Telemetry */}
        <div className="p-3 bg-white rounded border border-emerald-200/80 space-y-1">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
            Hardware Handshake
          </span>
          <div className="flex items-center gap-1.5 text-emerald-800 font-medium pt-1">
            <Radio className="w-3.5 h-3.5 text-emerald-600" />
            <span>Node Ack Confirmed</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">
            Latency: {intervention.verificationTelemetry.latencyMs}ms • Node: {intervention.verificationTelemetry.nodeId}
          </p>
        </div>

        {/* Operator Audit */}
        <div className="p-3 bg-white rounded border border-emerald-200/80 space-y-1">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
            Operator Audit
          </span>
          <div className="flex items-center gap-1.5 text-slate-800 font-medium pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{intervention.operator}</span>
          </div>
          <Link
            href="/interventions"
            className="text-[11px] text-emerald-700 hover:text-emerald-900 font-medium inline-flex items-center gap-1 pt-1"
          >
            View in Interventions Log →
          </Link>
        </div>
      </div>
    </Card>
  );
}
