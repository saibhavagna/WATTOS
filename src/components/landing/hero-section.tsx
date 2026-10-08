'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Power, Activity, AlertTriangle, Radio, Sparkles, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export function HeroSection() {
  const [demoState, setDemoState] = useState<'waste' | 'executing' | 'verified'>('waste');

  const handleSimulateAction = async () => {
    setDemoState('executing');
    await new Promise((resolve) => setTimeout(resolve, 800));
    setDemoState('verified');
  };

  const handleReset = () => {
    setDemoState('waste');
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold tracking-wide uppercase mb-6 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            ENERGY OPERATIONS FOR THE REAL WORLD
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            From energy data to{' '}
            <span className="text-emerald-700 underline decoration-emerald-300 decoration-wavy decoration-2 underline-offset-8">
              verified action.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            WATTOS continuously identifies energy waste, explains what is happening, recommends the right intervention, and verifies whether the action actually worked.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link href="/login" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-semibold shadow-md gap-2"
              >
                <span>Explore the Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            <Link href="#how-it-works" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
              >
                See How WATTOS Works
              </Button>
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              DETECT → UNDERSTAND → INTERVENE → VERIFY
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-emerald-600" />
              Physical Prototype Integrated
            </span>
          </div>
        </div>

        {/* Hero Visual: Live Operations Console Preview */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="rounded-xl border border-slate-300/80 bg-slate-900/5 p-2 sm:p-3 shadow-2xl backdrop-blur-xs">
            <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs">
              {/* Mock Window Header */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between text-white border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400 pl-2">
                    wattos-console // campus-operations // block-a
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    DEMO MODE | LOCAL BRIDGE (42ms)
                  </div>
                </div>
              </div>

              {/* Console Body */}
              <div className="p-4 sm:p-6 bg-slate-50/50 space-y-4">
                {/* Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">Campus Operations / Block A</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-600">10 Rooms Monitored</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-mono text-[11px]">Demo rule: unattended &gt; 10s</span>
                    {demoState === 'verified' && (
                      <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded"
                      >
                        <RefreshCw className="w-3 h-3" />
                        Replay
                      </button>
                    )}
                  </div>
                </div>

                {/* Incident / Verified Box */}
                {demoState === 'waste' && (
                  <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 animate-bounce" />
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                          POTENTIAL ENERGY WASTE: Room A-204
                        </span>
                      </div>
                      <Badge variant="warning" size="sm">
                        Demo Rule Exceeded
                      </Badge>
                    </div>

                    <div className="bg-white/80 p-3 rounded border border-amber-200/80 text-xs">
                      <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block">
                        WHY WATTOS FLAGGED THIS
                      </span>
                      <p className="mt-0.5 font-medium text-slate-800">
                        &ldquo;No detected presence while the light remained active beyond the configured threshold.&rdquo;
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-amber-200/80">
                      <div className="flex items-center gap-4 text-xs font-mono">
                        <span>Presence: <strong>Not detected</strong></span>
                        <span>Light state: <strong className="text-amber-800">ON</strong></span>
                        <span>Absence: <strong>00m 15s unattended</strong></span>
                      </div>

                      <Button
                        variant="primary"
                        size="sm"
                        onClick={handleSimulateAction}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs gap-1.5"
                      >
                        <Power className="w-3 h-3" />
                        REVIEW &amp; SWITCH OFF →
                      </Button>
                    </div>
                  </div>
                )}

                {demoState === 'executing' && (
                  <div className="p-6 rounded-lg bg-slate-900 text-white flex flex-col items-center justify-center space-y-2 text-center animate-pulse">
                    <div className="w-8 h-8 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
                    <p className="text-sm font-semibold">Executing intervention via ESP32 Node…</p>
                    <p className="text-xs text-slate-400 font-mono">Relay command dispatched • Awaiting hardware telemetry verification</p>
                  </div>
                )}

                {demoState === 'verified' && (
                  <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-3 animate-in fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-950">
                          INTERVENTION VERIFIED: Room A-204
                        </span>
                      </div>
                      <Badge variant="success" size="sm">
                        ✓ Executed &amp; Confirmed
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
                      <div className="p-2 bg-white rounded border border-emerald-200">
                        <span className="text-slate-500 text-[10px] uppercase block">Physical Transition</span>
                        <span className="font-semibold text-slate-800">Light ON → OFF</span>
                      </div>
                      <div className="p-2 bg-white rounded border border-emerald-200 font-mono">
                        <span className="text-slate-500 text-[10px] uppercase block">Hardware Handshake</span>
                        <span className="text-emerald-700 font-semibold">640ms (ESP32-Node-A204)</span>
                      </div>
                      <div className="p-2 bg-white rounded border border-emerald-200">
                        <span className="text-slate-500 text-[10px] uppercase block">Operational Status</span>
                        <span className="text-slate-800 font-semibold">Intervention Verified</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 10-Room Mini Grid Preview */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
                  {[
                    { id: 'A-201', p: true, l: true, s: 'Occupied' },
                    { id: 'A-202', p: false, l: false, s: 'Normal' },
                    { id: 'A-203', p: true, l: true, s: 'Occupied' },
                    {
                      id: 'A-204',
                      p: false,
                      l: demoState === 'verified' ? false : true,
                      s: demoState === 'verified' ? 'Normal' : 'Waste',
                    },
                    { id: 'A-205', p: true, l: true, s: 'Occupied' },
                    { id: 'A-206', p: false, l: false, s: 'Normal' },
                    { id: 'A-207', p: true, l: true, s: 'Occupied' },
                    { id: 'A-208', p: false, l: false, s: 'Normal' },
                    { id: 'A-209', p: true, l: true, s: 'Occupied' },
                    { id: 'A-210', p: false, l: false, s: 'Normal' },
                  ].map((r) => (
                    <div
                      key={r.id}
                      className={`p-2.5 rounded border text-xs ${
                        r.s === 'Waste'
                          ? 'bg-amber-100/60 border-amber-300 ring-1 ring-amber-300'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono font-semibold text-slate-800">
                        <span>{r.id}</span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            r.l ? 'bg-amber-500' : 'bg-slate-300'
                          }`}
                        />
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1 flex justify-between">
                        <span>{r.p ? 'Occupied' : 'Empty'}</span>
                        <span className={r.l ? 'text-amber-700 font-medium' : 'text-slate-400'}>
                          {r.l ? 'ON' : 'OFF'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
