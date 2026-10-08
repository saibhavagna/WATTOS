import React from 'react';
import { ArrowRight, AlertCircle, Eye, Activity, Cpu, UserCheck, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function ProblemSection() {
  const steps = [
    { label: 'Signals', desc: 'Meters, PIR sensors, smart relays, building timers' },
    { label: 'Data', desc: 'Raw time-series telemetry streams & logs' },
    { label: 'Detection', desc: 'Anomalies flagged in dashboards' },
    { label: 'Human Investigation', desc: 'Operator identifies cause & context' },
    { label: 'Action', desc: 'Targeted operational intervention & verification' },
  ];

  return (
    <section id="problem" className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-700 border border-slate-200">
            The Industry Challenge
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            Energy waste is an operations problem.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Buildings generate data from meters, sensors, equipment and schedules. But turning those signals into timely, verified action still requires people.
          </p>
        </div>

        {/* The Pipeline Visual & The Operational Gap */}
        <div className="mt-14">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
            {steps.map((step, idx) => (
              <div
                key={step.label}
                className={`p-5 rounded-lg border transition-all ${
                  idx >= 2 && idx <= 3
                    ? 'border-amber-300 bg-amber-50/40 relative'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400 font-semibold">
                    0{idx + 1}
                  </span>
                  {idx === 2 && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                      Delay point
                    </span>
                  )}
                </div>
                <h4 className="text-base font-bold text-slate-900 mt-2">
                  {step.label}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Operational Gap Highlight Banner */}
          <div className="mt-6 p-6 rounded-xl border border-amber-300 bg-amber-50/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  THE OPERATIONAL GAP
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  Dashboards show charts. Facilities need verified interventions.
                </h3>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  Most energy management systems stop after generating visualizations. Operators are overwhelmed with raw graphs and lack direct, closed-loop tools to investigate, actuate, and confirm the resolution.
                </p>
              </div>
            </div>

            <div className="shrink-0 font-mono text-xs font-semibold px-3 py-1.5 rounded bg-white text-slate-800 border border-amber-200 shadow-2xs">
              WATTOS Closes the Loop
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
