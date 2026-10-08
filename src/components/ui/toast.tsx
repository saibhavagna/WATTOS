'use client';

import React from 'react';
import { useOperations } from '@/context/operations-context';
import { AlertTriangle, CheckCircle2, XCircle, Info, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function OperationsToaster() {
  const { notifications, dismissNotification } = useOperations();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none px-4 sm:px-0">
      {notifications.slice(0, 3).map((notif) => {
        const isWaste = notif.type === 'waste_detected';
        const isVerified = notif.type === 'intervention_verified';
        const isError = notif.type === 'device_offline';

        return (
          <div
            key={notif.id}
            className={`pointer-events-auto p-4 rounded-lg border shadow-lg transition-all duration-200 animate-in fade-in slide-in-from-bottom-3 ${
              isWaste
                ? 'bg-amber-50/95 border-amber-300 text-amber-950'
                : isVerified
                ? 'bg-emerald-50/95 border-emerald-300 text-emerald-950'
                : isError
                ? 'bg-red-50/95 border-red-300 text-red-950'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="shrink-0 mt-0.5">
                {isWaste && <AlertTriangle className="w-5 h-5 text-amber-600 animate-bounce" />}
                {isVerified && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                {isError && <XCircle className="w-5 h-5 text-red-600" />}
                {!isWaste && !isVerified && !isError && <Info className="w-5 h-5 text-slate-500" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold tracking-tight uppercase">
                    {notif.title}
                  </h4>
                  <button
                    onClick={() => dismissNotification(notif.id)}
                    className="text-slate-400 hover:text-slate-700 p-0.5 rounded transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs mt-1 text-slate-700 leading-relaxed">
                  {notif.message}
                </p>

                {notif.roomId && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <Link
                      href={`/rooms/${notif.roomId}`}
                      onClick={() => dismissNotification(notif.id)}
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded transition-colors ${
                        isWaste
                          ? 'bg-amber-600 text-white hover:bg-amber-700'
                          : 'bg-slate-800 text-white hover:bg-slate-900'
                      }`}
                    >
                      Review Incident
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                    <button
                      onClick={() => dismissNotification(notif.id)}
                      className="text-xs text-slate-500 hover:text-slate-800 px-2 py-1"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
