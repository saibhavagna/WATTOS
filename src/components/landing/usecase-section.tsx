import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';

export function UseCaseSection() {
  const rooms = [
    { id: 'A-201', presence: true, light: true, status: 'Occupied' },
    { id: 'A-202', presence: false, light: false, status: 'Normal' },
    { id: 'A-203', presence: true, light: true, status: 'Occupied' },
    { id: 'A-204', presence: false, light: true, status: 'Potential Waste', incident: true },
    { id: 'A-205', presence: true, light: true, status: 'Occupied' },
    { id: 'A-206', presence: false, light: false, status: 'Normal' },
    { id: 'A-207', presence: true, light: true, status: 'Occupied' },
    { id: 'A-208', presence: false, light: false, status: 'Normal' },
    { id: 'A-209', presence: true, light: true, status: 'Occupied' },
    { id: 'A-210', presence: false, light: false, status: 'Normal' },
  ];

  return (
    <section id="use-case" className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-700 border border-slate-200">
              Initial Deployment
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Start with one room. Operate an entire facility.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Our inaugural prototype targets campus residence facilities (Block A). The system isolates unoccupied rooms with lights left active, enabling operators to eliminate waste without intruding on occupant privacy.
            </p>
          </div>

          <Link href="/login">
            <Button variant="primary" size="md" className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2">
              <span>Launch Warden Console</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* 10-Room Interactive Facility Map */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-700" />
              <span className="font-bold text-sm text-slate-900">Campus Operations / Block A — Floor 2 Directory</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-slate-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Normal / Occupied
              </span>
              <span className="flex items-center gap-1 text-amber-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Potential Waste (A-204)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
            {rooms.map((room) => (
              <div
                key={room.id}
                className={`p-3.5 rounded-lg border transition-all ${
                  room.incident
                    ? 'bg-amber-50 border-amber-300 shadow-sm ring-1 ring-amber-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between font-mono font-bold text-slate-900 text-sm">
                  <span>{room.id}</span>
                  {room.incident ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  ) : (
                    <span className="text-[10px] text-slate-400 font-normal">Node</span>
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 text-[11px]">
                    {room.presence ? 'Occupied' : 'No Presence'}
                  </span>
                  <Badge
                    variant={room.incident ? 'warning' : room.presence ? 'success' : 'neutral'}
                    size="sm"
                  >
                    {room.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
