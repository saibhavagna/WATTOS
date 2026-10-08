'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useOperations } from '@/context/operations-context';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDuration, formatTimestamp } from '@/lib/utils';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Filter,
  Eye,
  Power,
  RotateCcw,
} from 'lucide-react';
import { InterventionModal } from '@/components/rooms/intervention-modal';

export default function IncidentsPage() {
  const { incidents, getRoomById, executeLightIntervention, dismissIncident, isExecutingIntervention, resetDemoScenario } =
    useOperations();

  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'resolved' | 'dismissed'>('all');
  const [selectedIncidentForShutdown, setSelectedIncidentForShutdown] = useState<string | null>(null);

  const filteredIncidents = incidents.filter((inc) => {
    if (statusFilter === 'all') return true;
    return inc.status === statusFilter;
  });

  const activeCount = incidents.filter((i) => i.status === 'active').length;
  const resolvedCount = incidents.filter((i) => i.status === 'resolved').length;

  return (
    <div className="space-y-6 animate-in fade-in max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Energy Incidents Log
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit trail of detected waste anomalies and operational triage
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

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            statusFilter === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          All Incidents ({incidents.length})
        </button>

        <button
          onClick={() => setStatusFilter('active')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
            statusFilter === 'active'
              ? 'bg-amber-600 text-white'
              : 'bg-white text-amber-900 border border-amber-200 hover:bg-amber-50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          Active ({activeCount})
        </button>

        <button
          onClick={() => setStatusFilter('resolved')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
            statusFilter === 'resolved'
              ? 'bg-emerald-700 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Resolved ({resolvedCount})
        </button>

        <button
          onClick={() => setStatusFilter('dismissed')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            statusFilter === 'dismissed'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Dismissed
        </button>
      </div>

      {/* Incidents Table */}
      <Card className="border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Room</th>
                <th className="py-3 px-4">Issue / Diagnosis</th>
                <th className="py-3 px-4">Detected</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredIncidents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 italic">
                    No incidents matching this filter.
                  </td>
                </tr>
              ) : (
                filteredIncidents.map((inc) => {
                  const room = getRoomById(inc.roomId);
                  const duration = inc.status === 'active' && room ? room.absenceSeconds : inc.durationSeconds;

                  return (
                    <tr
                      key={inc.id}
                      className={
                        inc.status === 'active'
                          ? 'bg-amber-50/40 hover:bg-amber-50/70'
                          : 'hover:bg-slate-50/60'
                      }
                    >
                      {/* Room */}
                      <td className="py-3.5 px-4 font-bold text-slate-900 font-mono">
                        <Link
                          href={`/rooms/${inc.roomId}`}
                          className="hover:text-emerald-700 hover:underline"
                        >
                          {inc.roomId}
                        </Link>
                      </td>

                      {/* Issue */}
                      <td className="py-3.5 px-4 max-w-sm">
                        <div className="font-semibold text-slate-800">
                          {inc.issue}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate mt-0.5">
                          {inc.diagnosis}
                        </div>
                      </td>

                      {/* Detected Time */}
                      <td className="py-3.5 px-4 text-slate-600 font-mono">
                        {formatTimestamp(inc.detectedAt)}
                      </td>

                      {/* Duration */}
                      <td className="py-3.5 px-4 text-slate-700 font-mono">
                        {formatDuration(duration)}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        {inc.status === 'active' ? (
                          <Badge variant="warning" size="sm">
                            Active
                          </Badge>
                        ) : inc.status === 'resolved' ? (
                          <Badge variant="success" size="sm">
                            Resolved
                          </Badge>
                        ) : (
                          <Badge variant="neutral" size="sm">
                            Dismissed
                          </Badge>
                        )}
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/rooms/${inc.roomId}`}>
                            <Button variant="outline" size="sm" className="h-7 text-xs px-2.5">
                              <span>Review</span>
                              <ArrowRight className="w-3 h-3 ml-1" />
                            </Button>
                          </Link>

                          {inc.status === 'active' && (
                            <Button
                              variant="primary"
                              size="sm"
                              className="h-7 text-xs bg-emerald-700 hover:bg-emerald-800 text-white"
                              onClick={() => setSelectedIncidentForShutdown(inc.roomId)}
                            >
                              <Power className="w-3 h-3 mr-1" />
                              Shutdown
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Confirmation Modal */}
      {selectedIncidentForShutdown && (
        <InterventionModal
          isOpen={true}
          onClose={() => setSelectedIncidentForShutdown(null)}
          roomId={selectedIncidentForShutdown}
          roomName={`Room ${selectedIncidentForShutdown}`}
          onConfirm={async () => {
            await executeLightIntervention(selectedIncidentForShutdown);
            setSelectedIncidentForShutdown(null);
          }}
          isLoading={isExecutingIntervention}
        />
      )}
    </div>
  );
}
