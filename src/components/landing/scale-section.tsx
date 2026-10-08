import React from 'react';
import { Building, Hotel, HeartPulse, Factory, Server, School, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function ScaleSection() {
  const environments = [
    {
      title: 'University Campuses',
      desc: 'Dormitories, lecture halls, computer labs with variable class schedules.',
      icon: School,
      status: 'Initial Target',
      isCurrent: true,
    },
    {
      title: 'Commercial Buildings',
      desc: 'Multi-tenant office towers, meeting spaces, HVAC and lighting zones.',
      icon: Building,
      status: 'EXPANSION',
      isCurrent: false,
    },
    {
      title: 'Hotels & Hospitality',
      desc: 'Guest room HVAC reset upon checkout, corridor lighting optimization.',
      icon: Hotel,
      status: 'EXPANSION',
      isCurrent: false,
    },
    {
      title: 'Hospitals & Healthcare',
      desc: 'Non-critical administrative areas, outpatient clinics, consultation wings.',
      icon: HeartPulse,
      status: 'EXPANSION',
      isCurrent: false,
    },
    {
      title: 'Industrial Facilities',
      desc: 'Warehouse high-bay lighting, non-operating assembly line cutoffs.',
      icon: Factory,
      status: 'EXPANSION',
      isCurrent: false,
    },
    {
      title: 'Data Centers & Tech Hubs',
      desc: 'Auxiliary cooling zone alignment and server room lighting cutoffs.',
      icon: Server,
      status: 'EXPANSION',
      isCurrent: false,
    },
  ];

  return (
    <section id="expansion" className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase bg-slate-200 text-slate-800 border border-slate-300">
            Platform Scalability
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            Engineered to scale across multi-facility operations.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            The core sense-diagnose-act-verify loop applies anywhere energy is wasted in unoccupied spaces. While our physical validation starts in university dorms, the architecture is designed for enterprise buildings.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {environments.map((env) => {
            const Icon = env.icon;
            return (
              <div
                key={env.title}
                className="p-6 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge
                      variant={env.isCurrent ? 'success' : 'neutral'}
                      size="sm"
                      className={!env.isCurrent ? 'bg-slate-100 text-slate-600 font-mono text-[10px] tracking-wider' : ''}
                    >
                      {env.status}
                    </Badge>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 mt-4">
                    {env.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {env.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-mono">
                  {env.isCurrent ? '● Active Physical Demo' : '○ Architecture Ready'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
