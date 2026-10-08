/**
 * WATTOS Device Service
 * Hardware abstraction layer for ESP32 and IoT nodes.
 * Supports both Live Hardware (HTTP API) and High-Fidelity Mock Mode.
 */

export interface DeviceTelemetryResponse {
  presence: boolean;
  light: boolean;
  absenceSeconds: number;
  waste: boolean;
  deviceOnline: boolean;
  nodeId: string;
  timestamp: string;
}

export interface DeviceControlResponse {
  success: boolean;
  light: boolean;
  latencyMs: number;
  nodeId: string;
  error?: string;
}

export class DeviceService {
  private esp32Url: string;
  private isMockMode: boolean;

  constructor() {
    this.esp32Url = process.env.NEXT_PUBLIC_ESP32_URL || 'http://192.168.1.100';
    this.isMockMode = process.env.NEXT_PUBLIC_MOCK_MODE !== 'false';
  }

  public isMock(): boolean {
    return this.isMockMode;
  }

  public getBaseUrl(): string {
    return this.esp32Url;
  }

  /**
   * Retrieves telemetry status from the target room node
   */
  async getStatus(roomId: string = 'A-204'): Promise<DeviceTelemetryResponse> {
    if (this.isMockMode) {
      // Simulate fast local response
      return {
        presence: false,
        light: true,
        absenceSeconds: 15,
        waste: true,
        deviceOnline: true,
        nodeId: `esp32-${roomId.toLowerCase()}`,
        timestamp: new Date().toISOString(),
      };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const response = await fetch(`${this.esp32Url}/api/v1/status?room=${roomId}`, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' },
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Device responded with HTTP ${response.status}`);
      }

      const data = await response.json();
      return {
        presence: Boolean(data.presence),
        light: Boolean(data.light),
        absenceSeconds: Number(data.absenceSeconds || 0),
        waste: Boolean(data.waste),
        deviceOnline: true,
        nodeId: data.nodeId || `esp32-${roomId.toLowerCase()}`,
        timestamp: new Date().toISOString(),
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Device connection failed';
      console.warn(`[DeviceService] Hardware status fetch failed for ${roomId}:`, message);
      throw new Error(`Failed to reach ESP32 node at ${this.esp32Url}: ${message}`);
    }
  }

  /**
   * Sends remote shutdown command to turn off lighting fixture
   */
  async turnLightOff(roomId: string = 'A-204'): Promise<DeviceControlResponse> {
    const startTime = performance.now();

    if (this.isMockMode) {
      // Simulate realistic network round-trip and relay actuation (600 - 850ms)
      const simulatedDelay = Math.floor(Math.random() * 250) + 600;
      await new Promise((resolve) => setTimeout(resolve, simulatedDelay));

      const latencyMs = Math.round(performance.now() - startTime);
      return {
        success: true,
        light: false,
        latencyMs,
        nodeId: `esp32-${roomId.toLowerCase()}`,
      };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(`${this.esp32Url}/api/v1/control/light`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          room: roomId,
          action: 'TURN_OFF',
          source: 'WATTOS_OPERATOR_CONSOLE',
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const latencyMs = Math.round(performance.now() - startTime);

      if (!response.ok) {
        const errorText = await response.text();
        return {
          success: false,
          light: true,
          latencyMs,
          nodeId: `esp32-${roomId.toLowerCase()}`,
          error: `Device rejected command (HTTP ${response.status}): ${errorText}`,
        };
      }

      const data = await response.json();
      return {
        success: data.success === true,
        light: Boolean(data.light),
        latencyMs,
        nodeId: data.nodeId || `esp32-${roomId.toLowerCase()}`,
      };
    } catch (err: unknown) {
      const latencyMs = Math.round(performance.now() - startTime);
      const message = err instanceof Error ? err.message : 'Network failure';
      return {
        success: false,
        light: true,
        latencyMs,
        nodeId: `esp32-${roomId.toLowerCase()}`,
        error: `ESP32 connection error: ${message}`,
      };
    }
  }

  /**
   * Diagnostic ping to check hardware node health
   */
  async pingDevice(roomId: string = 'A-204'): Promise<{ online: boolean; latencyMs: number; nodeId: string }> {
    const start = performance.now();
    if (this.isMockMode) {
      await new Promise((resolve) => setTimeout(resolve, 80));
      return {
        online: true,
        latencyMs: Math.round(performance.now() - start),
        nodeId: `esp32-${roomId.toLowerCase()}`,
      };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`${this.esp32Url}/api/v1/ping`, { signal: controller.signal });
      clearTimeout(timeoutId);
      return {
        online: res.ok,
        latencyMs: Math.round(performance.now() - start),
        nodeId: `esp32-${roomId.toLowerCase()}`,
      };
    } catch {
      return {
        online: false,
        latencyMs: Math.round(performance.now() - start),
        nodeId: `esp32-${roomId.toLowerCase()}`,
      };
    }
  }
}

export const deviceService = new DeviceService();
