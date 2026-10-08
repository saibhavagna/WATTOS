'use client';

import React from 'react';
import Link from 'next/link';
import { Room } from '@/types/operations';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Lightbulb, Radio, AlertTriangle } from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';

interface RoomGridCardProps {
  room: Room;
}

export function RoomGridCard({ room }: RoomGridCardProps) {
  const isWaste = room.status === 'potential_waste' || room.hasIncident;
  const isOccupied = room.presence;

  return (
    <Link href={`/rooms/${room.id}`} className="block group">
      <Card
        className={cn(
          'p-4 transition-all duration-150 relative overflow-hidden',
          isWaste
            ? 'border-amber-400 bg-amber-50/20 hover:border-amber-500 shadow-sm ring-1 ring-amber-300'
            : 'border-slate-200 hover:border-slate-300 hover:shadow-cardHover'
        )}
      >
        {/* Top bar: Room ID & Operational Status */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
              {room.id}
            </span>
            <span className="text-[11px] text-slate-400 font-normal">
              Floor {room.floor}
            </span>
          </div>

          <div>
            {isWaste ? (
              <Badge variant="warning" size="sm" className="gap-1 animate-pulse font-semibold">
                <AlertTriangle className="w-3 h-3 text-amber-600" />
                Potential Waste
              </Badge>
            ) : isOccupied ? (
              <Badge variant="success" size="sm">
                Occupied
              </Badge>
            ) : (
              <Badge variant="neutral" size="sm">
                Normal
              </Badge>
            )}
          </div>
        </div>

        {/* Signals: Presence & Light */}
        <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
          {/* Presence Signal */}
          <div className="flex items-center gap-1.5 text-slate-600">
            <div
              className={cn(
                'w-2 h-2 rounded-full',
                isOccupied ? 'bg-emerald-500' : 'bg-slate-300'
              )}
            />
            <span className="text-[11px]">
              {isOccupied ? 'Present' : 'Not detected'}
            </span>
          </div>

          {/* Light Signal */}
          <div className="flex items-center gap-1.5 text-slate-600 justify-end">
            <Lightbulb
              className={cn(
                'w-3.5 h-3.5',
                room.light ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
              )}
            />
            <span className={cn('text-[11px]', room.light ? 'font-medium text-slate-800' : 'text-slate-500')}>
              {room.light ? 'Light ON' : 'Light OFF'}
            </span>
          </div>
        </div>

        {/* Bottom meta: Node ID and absence if unoccupied */}
        <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span className="flex items-center gap-1">
            <Radio className="w-2.5 h-2.5 text-emerald-500" />
            {room.deviceId}
          </span>
          {!isOccupied && (
            <span>
              Unattended: {formatDuration(room.absenceSeconds)}
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}
