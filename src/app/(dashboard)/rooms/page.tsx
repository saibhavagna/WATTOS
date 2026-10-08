'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useOperations } from '@/context/operations-context';
import { RoomGridCard } from '@/components/dashboard/room-grid-card';
import { Button } from '@/components/ui/button';
import { DoorClosed, Filter, Plus, ShieldCheck, RefreshCw } from 'lucide-react';
import { RoomStatus } from '@/types/operations';

export default function RoomsPage() {
  const { rooms, resetDemoScenario } = useOperations();
  const [filter, setFilter] = useState<'all' | 'potential_waste' | 'occupied' | 'normal'>('all');

  const filteredRooms = rooms.filter((room) => {
    if (filter === 'all') return true;
    if (filter === 'potential_waste') return room.status === 'potential_waste' || room.hasIncident;
    if (filter === 'occupied') return room.presence;
    if (filter === 'normal') return !room.presence && !room.light;
    return true;
  });

  const wasteCount = rooms.filter((r) => r.status === 'potential_waste' || r.hasIncident).length;
  const occupiedCount = rooms.filter((r) => r.presence).length;

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Rooms Operations Directory
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Campus Operations • Block A • 10 Monitored Units
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={resetDemoScenario}
            className="text-xs text-slate-600 gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset State
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            filter === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          All Rooms ({rooms.length})
        </button>

        <button
          onClick={() => setFilter('potential_waste')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
            filter === 'potential_waste'
              ? 'bg-amber-600 text-white'
              : 'bg-white text-amber-900 border border-amber-200 hover:bg-amber-50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          Potential Waste ({wasteCount})
        </button>

        <button
          onClick={() => setFilter('occupied')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
            filter === 'occupied'
              ? 'bg-emerald-700 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Occupied ({occupiedCount})
        </button>

        <button
          onClick={() => setFilter('normal')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            filter === 'normal'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Normal ({rooms.length - wasteCount - occupiedCount})
        </button>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {filteredRooms.map((room) => (
          <RoomGridCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}
