'use client';

import React, { useState } from 'react';
import { Eye, Search, GitFork, Power, CheckCircle, Brain, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function LoopSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: 'SENSE',
      subtitle: 'Continuous Telemetry',
      desc: 'Energy, occupancy, equipment and environmental signals streamed from IoT nodes.',
      icon: Eye,
      detail: 'PIR sensors, optical light sensors, smart sub-meters, and schedule feeds capture ground truth.',
    },
    {
      num: '02',
      title: 'DIAGNOSE',
      subtitle: 'Contextual Correlation',
      desc: 'Correlate signals, baselines, building schedules, and operational context.',
      icon: Search,
      detail: 'Distinguishes between intentional after-hours maintenance and genuine unoccupied waste.',
    },
    {
      num: '03',
      title: 'DECIDE',
      subtitle: 'Operational Triage',
      desc: 'Select an appropriate intervention based on facility rules and severity thresholds.',
      icon: GitFork,
      detail: 'Generates structured recommendations with clear causal rationale for the facility operator.',
    },
    {
      num: '04',
      title: 'ACT',
      subtitle: 'Operator-Approved Action',
      desc: 'Recommend or execute an approved action via encrypted hardware relays.',
      icon: Power,
      detail: 'The warden or operator reviews and triggers the action with a single operational confirmation.',
    },
    {
      num: '05',
      title: 'VERIFY',
      subtitle: 'Telemetry Confirmation',
      desc: 'Measure and confirm the physical outcome from hardware sensor feedback.',
      icon: CheckCircle,
      detail: 'Never marks an action done until the node sensor telemetry acknowledges the state transition.',
    },
    {
      num: '06',
      title: 'LEARN',
      subtitle: 'Operational Memory',
      desc: 'Store the result to refine future threshold decisions and eliminate recurring waste.',
      icon: Brain,
      detail: 'Identifies chronic problem rooms, anomalous occupancy patterns, and building optimization opportunities.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
            The WATTOS Loop
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            How WATTOS Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A continuous, closed-loop operating system engineered for facility operators.
          </p>
        </div>

        {/* 6-Stage Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;

            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer rounded-xl border p-6 transition-all duration-200 bg-white ${
                  isSelected
                    ? 'border-emerald-600 shadow-md ring-1 ring-emerald-600'
                    : 'border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-400">
                    {step.num}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                    {step.subtitle}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  {step.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
