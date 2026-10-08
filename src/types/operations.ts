export type RoomStatus = 'normal' | 'occupied' | 'potential_waste' | 'offline';

export type IncidentStatus = 'active' | 'resolved' | 'dismissed';

export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface RoomTelemetry {
  presence: boolean;
  light: boolean;
  absenceSeconds: number;
  waste: boolean;
  lastUpdated: string;
}

export interface Room {
  id: string; // e.g. 'A-204'
  name: string; // e.g. 'Room A-204'
  floor: number; // 2
  block: string; // 'Block A'
  campus: string; // 'Campus Operations'
  presence: boolean;
  light: boolean;
  absenceSeconds: number;
  status: RoomStatus;
  deviceOnline: boolean;
  deviceId: string;
  hasIncident: boolean;
  activeIncidentId?: string;
  lastInterventionId?: string;
}

export interface Incident {
  id: string;
  roomId: string;
  roomName: string;
  issue: string;
  diagnosis: string;
  recommendedAction: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  detectedAt: string;
  durationSeconds: number;
  presenceSignal: boolean;
  lightSignal: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
  resolutionType?: 'remote_shutdown' | 'manual_override' | 'dismissed' | 'presence_restored';
}

export interface Intervention {
  id: string;
  incidentId: string;
  roomId: string;
  roomName: string;
  action: string;
  operator: string;
  timestamp: string;
  status: 'executing' | 'verified' | 'failed';
  beforeState: {
    presence: boolean;
    light: boolean;
    absenceDuration: string;
  };
  afterState: {
    presence: boolean;
    light: boolean;
  };
  verificationTelemetry: {
    latencyMs: number;
    deviceAck: boolean;
    confirmedLightState: boolean;
    nodeId: string;
  };
}

export interface SimulatedPowerProfile {
  time: string;
  simulatedLoadKw: number;
  baselineKw: number;
  wasteKw: number;
}

export interface FacilityStats {
  activeIncidentsCount: number;
  roomsMonitoredCount: number;
  interventionsTodayCount: number;
  deviceStatus: 'online' | 'degraded' | 'offline';
  simulatedCurrentLoadKw: number;
  simulatedTodayConsumptionKwh: number;
  simulatedYesterdayConsumptionKwh: number;
  simulatedEstimatedWasteKwh: number;
}
