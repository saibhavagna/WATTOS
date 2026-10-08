'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Room, Incident, Intervention, FacilityStats } from '@/types/operations';
import { INITIAL_ROOMS, INITIAL_INCIDENTS, INITIAL_INTERVENTIONS, INITIAL_FACILITY_STATS } from '@/lib/mock-data';
import { deviceService } from '@/lib/device-service';
import { formatUnattendedDuration } from '@/lib/utils';

export interface OperationalNotification {
  id: string;
  type: 'waste_detected' | 'intervention_verified' | 'device_offline' | 'info';
  title: string;
  message: string;
  roomId?: string;
  timestamp: string;
  read: boolean;
}

interface OperationsContextType {
  rooms: Room[];
  incidents: Incident[];
  interventions: Intervention[];
  facilityStats: FacilityStats;
  notifications: OperationalNotification[];
  isExecutingIntervention: boolean;
  lastVerifiedIntervention: Intervention | null;
  deviceOnline: boolean;
  deviceLatencyMs: number;
  mockMode: boolean;
  dismissNotification: (id: string) => void;
  executeLightIntervention: (roomId: string, operator?: string) => Promise<{ success: boolean; intervention?: Intervention; error?: string }>;
  dismissIncident: (incidentId: string) => void;
  resetDemoScenario: () => void;
  triggerWasteScenario: (roomId?: string) => void;
  toggleRoomPresence: (roomId: string) => void;
  toggleRoomLight: (roomId: string) => void;
  getRoomById: (roomId: string) => Room | undefined;
}

const OperationsContext = createContext<OperationsContextType | undefined>(undefined);

export function OperationsProvider({ children }: { children: ReactNode }) {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [interventions, setInterventions] = useState<Intervention[]>(INITIAL_INTERVENTIONS);
  const [facilityStats, setFacilityStats] = useState<FacilityStats>(INITIAL_FACILITY_STATS);
  const [notifications, setNotifications] = useState<OperationalNotification[]>([
    {
      id: 'notif-init-204',
      type: 'waste_detected',
      title: 'Potential Energy Waste Flagged',
      message: 'Room A-204: No detected presence while light remained active (Demo rule: unattended > 10s).',
      roomId: 'A-204',
      timestamp: new Date().toISOString(),
      read: false,
    },
  ]);
  const [isExecutingIntervention, setIsExecutingIntervention] = useState<boolean>(false);
  const [lastVerifiedIntervention, setLastVerifiedIntervention] = useState<Intervention | null>(null);
  const [deviceOnline, setDeviceOnline] = useState<boolean>(true);
  const [deviceLatencyMs, setDeviceLatencyMs] = useState<number>(42);
  const [mockMode] = useState<boolean>(deviceService.isMock());

  // Ping device periodically to reflect live connectivity
  useEffect(() => {
    const checkPing = async () => {
      try {
        const res = await deviceService.pingDevice();
        setDeviceOnline(res.online);
        setDeviceLatencyMs(res.latencyMs);
      } catch {
        setDeviceOnline(false);
      }
    };
    checkPing();
    const interval = setInterval(checkPing, 10000);
    return () => clearInterval(interval);
  }, []);

  // Live timer for absence duration and automated waste detection
  useEffect(() => {
    const timer = setInterval(() => {
      setRooms((prevRooms) =>
        prevRooms.map((room) => {
          if (!room.presence) {
            const nextAbsence = room.absenceSeconds + 1;
            const isWaste = room.light && nextAbsence >= 10;
            return {
              ...room,
              absenceSeconds: nextAbsence,
              status: isWaste ? 'potential_waste' : room.status === 'occupied' ? 'normal' : room.status,
              hasIncident: isWaste || room.hasIncident,
            };
          }
          return {
            ...room,
            absenceSeconds: 0,
            status: room.light ? 'occupied' : 'normal',
          };
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Keep stats in sync with live counts
  useEffect(() => {
    const activeCount = incidents.filter((inc) => inc.status === 'active').length;
    setFacilityStats((prev) => ({
      ...prev,
      activeIncidentsCount: activeCount,
      interventionsTodayCount: interventions.filter((i) => {
        const isToday = new Date(i.timestamp).toDateString() === new Date().toDateString();
        return isToday && i.status === 'verified';
      }).length,
      deviceStatus: deviceOnline ? 'online' : 'offline',
    }));
  }, [incidents, interventions, deviceOnline]);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const getRoomById = useCallback(
    (roomId: string) => {
      return rooms.find((r) => r.id.toLowerCase() === roomId.toLowerCase());
    },
    [rooms]
  );

  /**
   * Complete verified intervention loop
   */
  const executeLightIntervention = useCallback(
    async (roomId: string, operator: string = 'Warden (Campus Operations / Block A)') => {
      setIsExecutingIntervention(true);

      const targetRoom: Room = rooms.find((r) => r.id.toLowerCase() === roomId.toLowerCase()) || {
        id: roomId,
        name: `Room ${roomId}`,
        floor: 2,
        block: 'Block A',
        campus: 'Campus Operations',
        presence: false,
        light: true,
        absenceSeconds: 15,
        status: 'potential_waste' as const,
        deviceOnline: true,
        deviceId: `esp32-${roomId.toLowerCase()}`,
        hasIncident: true,
      };

      const beforePresence = targetRoom.presence;
      const beforeLight = targetRoom.light;
      const beforeAbsence = formatUnattendedDuration(targetRoom.absenceSeconds);

      try {
        // Send command to hardware / mock layer
        const result = await deviceService.turnLightOff(roomId);

        if (!result.success || result.light !== false) {
          throw new Error(result.error || 'Device verification returned active state.');
        }

        const interventionId = `INT-${roomId.replace(/[^a-zA-Z0-9]/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

        const newIntervention: Intervention = {
          id: interventionId,
          incidentId: targetRoom.activeIncidentId || `INC-${roomId.replace(/[^a-zA-Z0-9]/g, '')}-${Date.now().toString().slice(-4)}`,
          roomId: targetRoom.id,
          roomName: targetRoom.name,
          action: 'Remote light shutdown',
          operator,
          timestamp: new Date().toISOString(),
          status: 'verified',
          beforeState: {
            presence: beforePresence,
            light: beforeLight,
            absenceDuration: beforeAbsence,
          },
          afterState: {
            presence: false,
            light: false,
          },
          verificationTelemetry: {
            latencyMs: result.latencyMs,
            deviceAck: true,
            confirmedLightState: false,
            nodeId: result.nodeId,
          },
        };

        // 1. Update Room State
        setRooms((prev) =>
          prev.map((r) =>
            r.id.toLowerCase() === roomId.toLowerCase()
              ? {
                  ...r,
                  light: false,
                  status: 'normal',
                  hasIncident: false,
                  activeIncidentId: undefined,
                  lastInterventionId: interventionId,
                }
              : r
          )
        );

        // 2. Resolve Incident
        setIncidents((prev) =>
          prev.map((inc) =>
            inc.roomId.toLowerCase() === roomId.toLowerCase() && inc.status === 'active'
              ? {
                  ...inc,
                  status: 'resolved',
                  resolvedAt: new Date().toISOString(),
                  resolvedBy: operator,
                  resolutionType: 'remote_shutdown',
                }
              : inc
          )
        );

        // 3. Add to Interventions History
        setInterventions((prev) => [newIntervention, ...prev]);
        setLastVerifiedIntervention(newIntervention);

        // 4. Create Operations Notification
        setNotifications((prev) => [
          {
            id: `notif-int-${Date.now()}`,
            type: 'intervention_verified',
            title: 'Intervention Verified',
            message: `${targetRoom.name}: Light state changed from ON → OFF. Telemetry verified in ${result.latencyMs}ms.`,
            roomId: targetRoom.id,
            timestamp: new Date().toISOString(),
            read: false,
          },
          ...prev,
        ]);

        setIsExecutingIntervention(false);
        return { success: true, intervention: newIntervention };
      } catch (err: unknown) {
        setIsExecutingIntervention(false);
        const errorMsg = err instanceof Error ? err.message : 'Unknown intervention error';
        console.error('[OperationsContext] Intervention execution failed:', errorMsg);

        setNotifications((prev) => [
          {
            id: `notif-err-${Date.now()}`,
            type: 'device_offline',
            title: 'Intervention Failed',
            message: `Could not shut down light in ${roomId}: ${errorMsg}`,
            roomId,
            timestamp: new Date().toISOString(),
            read: false,
          },
          ...prev,
        ]);

        return { success: false, error: errorMsg };
      }
    },
    [rooms]
  );

  const dismissIncident = useCallback((incidentId: string) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === incidentId) {
          return {
            ...inc,
            status: 'dismissed',
            resolvedAt: new Date().toISOString(),
            resolvedBy: 'Warden (Dismissed)',
            resolutionType: 'dismissed',
          };
        }
        return inc;
      })
    );
    setRooms((prev) =>
      prev.map((r) => (r.activeIncidentId === incidentId ? { ...r, hasIncident: false, activeIncidentId: undefined } : r))
    );
  }, []);

  const resetDemoScenario = useCallback(() => {
    setRooms(INITIAL_ROOMS);
    setIncidents(INITIAL_INCIDENTS);
    setInterventions(INITIAL_INTERVENTIONS);
    setLastVerifiedIntervention(null);
    setNotifications([
      {
        id: `notif-reset-${Date.now()}`,
        type: 'waste_detected',
        title: 'Demo State Reset: Incident Active',
        message: 'Room A-204 initialized with Potential Energy Waste (No detected presence, Light: ON).',
        roomId: 'A-204',
        timestamp: new Date().toISOString(),
        read: false,
      },
    ]);
  }, []);

  const triggerWasteScenario = useCallback((roomId: string = 'A-204') => {
    const incidentId = `INC-${roomId.replace(/[^a-zA-Z0-9]/g, '')}-${Date.now().toString().slice(-3)}`;
    setRooms((prev) =>
      prev.map((r) =>
        r.id.toLowerCase() === roomId.toLowerCase()
          ? {
              ...r,
              presence: false,
              light: true,
              absenceSeconds: 15,
              status: 'potential_waste',
              hasIncident: true,
              activeIncidentId: incidentId,
            }
          : r
      )
    );

    const newIncident: Incident = {
      id: incidentId,
      roomId,
      roomName: `Room ${roomId}`,
      issue: 'No detected presence + light active',
      diagnosis: 'No detected presence while the light remained active beyond the configured threshold.',
      recommendedAction: 'Switch off the room light.',
      severity: 'medium',
      status: 'active',
      detectedAt: new Date().toISOString(),
      durationSeconds: 15,
      presenceSignal: false,
      lightSignal: true,
    };

    setIncidents((prev) => [newIncident, ...prev.filter((i) => i.roomId !== roomId || i.status !== 'active')]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: 'waste_detected',
        title: 'Potential Energy Waste Flagged',
        message: `Room ${roomId}: No detected presence while light remains ON (Demo rule: unattended > 10s).`,
        roomId,
        timestamp: new Date().toISOString(),
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const toggleRoomPresence = useCallback((roomId: string) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id.toLowerCase() === roomId.toLowerCase()) {
          const nextPresence = !r.presence;
          return {
            ...r,
            presence: nextPresence,
            absenceSeconds: nextPresence ? 0 : 1,
            status: nextPresence ? (r.light ? 'occupied' : 'normal') : r.light ? 'potential_waste' : 'normal',
          };
        }
        return r;
      })
    );
  }, []);

  const toggleRoomLight = useCallback((roomId: string) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id.toLowerCase() === roomId.toLowerCase()) {
          const nextLight = !r.light;
          return {
            ...r,
            light: nextLight,
            status: !r.presence && nextLight ? 'potential_waste' : r.presence && nextLight ? 'occupied' : 'normal',
          };
        }
        return r;
      })
    );
  }, []);

  return (
    <OperationsContext.Provider
      value={{
        rooms,
        incidents,
        interventions,
        facilityStats,
        notifications,
        isExecutingIntervention,
        lastVerifiedIntervention,
        deviceOnline,
        deviceLatencyMs,
        mockMode,
        dismissNotification,
        executeLightIntervention,
        dismissIncident,
        resetDemoScenario,
        triggerWasteScenario,
        toggleRoomPresence,
        toggleRoomLight,
        getRoomById,
      }}
    >
      {children}
    </OperationsContext.Provider>
  );
}

export function useOperations() {
  const context = useContext(OperationsContext);
  if (!context) {
    throw new Error('useOperations must be used within an OperationsProvider');
  }
  return context;
}
