'use client';

import React from 'react';
import { AlertCircle, Power, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InterventionModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomId: string;
  roomName: string;
  onConfirm: () => Promise<void>;
  isLoading: boolean;
}

export function InterventionModal({
  isOpen,
  onClose,
  roomId,
  roomName,
  onConfirm,
  isLoading,
}: InterventionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={isLoading ? undefined : onClose}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-lg border border-slate-200 shadow-xl max-w-md w-full p-6 z-10 space-y-4 animate-in fade-in zoom-in-95">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Power className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Switch off {roomName} light?
              </h3>
              <p className="text-xs text-slate-500">
                Remote shutdown intervention • Facility Control
              </p>
            </div>
          </div>
          {!isLoading && (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="p-3.5 bg-slate-50 rounded-md border border-slate-200 text-xs space-y-2">
          <div className="flex items-start gap-2 text-slate-700">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-slate-800">Operational Confirmation</p>
              <p className="text-slate-600 mt-0.5">
                Executing this intervention will send an encrypted shutdown command to node{' '}
                <code className="font-mono text-slate-800 bg-slate-200/80 px-1 py-0.5 rounded">
                  esp32-{roomId.toLowerCase()}
                </code>
                . Telemetry will confirm the light state transition from ON → OFF.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            variant="outline"
            size="md"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={onConfirm}
            isLoading={isLoading}
            className="bg-emerald-700 hover:bg-emerald-800 text-white"
          >
            {isLoading ? 'Executing intervention…' : 'Confirm Switch Off'}
          </Button>
        </div>
      </div>
    </div>
  );
}
