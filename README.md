# WATTOS — Energy Operations Platform

> **"WATTOS turns building energy data into verified operational action."**

WATTOS is an AI-powered energy operations platform for facility operators. It is engineered from the ground up not as a passive monitoring dashboard or smart-home gadget, but as a closed-loop operations console: **DETECT → UNDERSTAND → INTERVENE → VERIFY**.

---

## ⚡ The Core Problem & The Operational Gap

Buildings generate continuous telemetry from meters, PIR sensors, smart relays, and schedules. However, turning those signals into timely, verified intervention still requires human operators.

Most energy management systems stop after generating visualizations. Operators are left with raw graphs and no direct mechanism to diagnose, actuate, and verify waste resolution. **WATTOS closes the operational loop.**

---

## 🔁 The 6-Stage WATTOS Loop

```
  01. SENSE      ──►  Presence, light state, and environmental signals from IoT nodes
  02. DIAGNOSE   ──►  Correlate telemetry with room occupancy & baseline thresholds
  03. DECIDE     ──►  Formulate structured operational recommendation with causal rationale
  04. ACT        ──►  Operator authorizes encrypted remote shutdown
  05. VERIFY     ──►  Hardware node sensor telemetrically confirms state transition
  06. LEARN      ──►  Log incident to eliminate recurring operational waste
```

---

## 🏢 Initial Deployment Target: Campus Operations (Block A)

The inaugural physical validation prototype is deployed across **10 rooms in Block A** (Rooms A-201 through A-210):

* **Validation Focus**: Unoccupied rooms with lighting left active (e.g., occupant leaves room without turning off fixtures).
* **Demo Waste Rule**: `Presence = False` **AND** `Light = ON` **AND** `Unattended Duration >= 10s` $\rightarrow$ Triggers active incident alert on Room A-204.
* **Closed-Loop Verification**: Operator clicks **REVIEW & SWITCH OFF** $\rightarrow$ ESP32 actuates relay $\rightarrow$ Sensor confirms `Light = OFF` $\rightarrow$ State transitions to **INTERVENTION VERIFIED**.

---

## 🛠️ Tech Stack & Architecture

* **Framework**: Next.js 14 (App Router) + React 18
* **Language**: TypeScript (Strict typing for all operational models)
* **Styling**: Tailwind CSS (Linear / Stripe climate-tech aesthetic: charcoal typography, warm off-white surfaces, deep emerald accents)
* **Icons & Visuals**: Lucide React + Recharts
* **State Management**: Reactive React Context with real-time absence timers and simulated/live telemetry polling
* **Hardware Abstraction Layer**: `src/lib/device-service.ts` supporting both live ESP32 HTTP APIs and high-fidelity Mock Mode.

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      WATTOS Web Console                     │
│   (Landing Page / Warden Console / Incidents / Analytics)   │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│             Device Service Abstraction Layer                │
│                 (src/lib/device-service.ts)                 │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
    (MOCK_MODE = true)               (MOCK_MODE = false)
               │                              │
               ▼                              ▼
┌─────────────────────────────┐   ┌───────────────────────────┐
│ Real-Time Simulation Engine │   │      ESP32 IoT Node       │
│  - Absence Timer Ticking    │   │  - IR Proximity Sensor    │
│  - Latency Emulation (600ms)│   │  - Optical Light Sensor   │
│  - Telemetry Handshake Ack  │   │  - 5V Relay Actuator      │
└─────────────────────────────┘   └───────────────────────────┘
```

---

## 🔬 Hardware Integration & ESP32 API Contract

WATTOS interacts with the ESP32 node via simple, standard HTTP endpoints:

### 1. `GET /api/v1/status?room=A-204`
**Response:**
```json
{
  "room": "A-204",
  "presence": false,
  "light": true,
  "absenceSeconds": 15,
  "waste": true,
  "nodeId": "esp32-node-a204"
}
```

### 2. `POST /api/v1/control/light`
**Request Payload:**
```json
{
  "room": "A-204",
  "action": "TURN_OFF",
  "source": "WATTOS_OPERATOR_CONSOLE"
}
```
**Response:**
```json
{
  "success": true,
  "light": false,
  "nodeId": "esp32-node-a204"
}
```

---

## ⚠️ Important Safety & Honesty Disclosure

* **Physical Prototype Validation**: Validates presence detection, light state sensing, absence duration, remote shutdown, and hardware telemetry verification.
* **Simulated Power / Load Analytics**: All power profiles, kW demand, and kWh consumption metrics are explicitly marked with `[DEMO / SIMULATED]` tags to represent the future sub-metering product interface.

---

## 🚀 Quickstart & Setup

### Prerequisites
* Node.js 18+ or 20+
* npm, pnpm, or bun

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-org/wattos.git
cd wattos
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Settings in `.env.local`:
```env
# Set to 'true' for standalone hackathon demo, or 'false' when connected to physical ESP32
NEXT_PUBLIC_MOCK_MODE=true

# Local IP address of your ESP32 Wi-Fi node
NEXT_PUBLIC_ESP32_URL=http://192.168.1.100
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 🎬 2-Minute Hackathon Demo Script

1. **Public Landing Page (`/`)**: Show the hero headline (*"From energy data to verified action"*), the interactive operations console preview, and the 6-stage WATTOS loop.
2. **Operator Login (`/login`)**: Click **Auto-fill** (`warden@wattos.demo` / `demo123`) and click **Sign In**.
3. **Campus Operations / Block A Dashboard (`/dashboard`)**:
   * Observe **1 Active Incident** on **Room A-204** with ticking absence counter (*08m 37s unattended*).
   * Review in-app operational alert toast.
   * Point out the **Physical Prototype** section showing sensor & controller health.
   * Point out the **Hostel Block A — Floor 2 Operations Directory** demonstrating room $\rightarrow$ floor $\rightarrow$ building scalability.
4. **Room Detail & Intervention (`/rooms/A-204`)**:
   * Review Live Signals (Presence: *Not detected*, Light: *ON*, Absence: *00m 15s unattended*).
   * Review Diagnosis: *"No detected presence while the light remained active beyond the configured threshold."*
   * Click **SWITCH OFF LIGHT** $\rightarrow$ Confirm dialog $\rightarrow$ Observe execution spinner.
   * Observe **INTERVENTION VERIFIED** card appear with telemetry latency (640ms) and light transition ($ON \rightarrow OFF$).
5. **Incidents & Interventions Audit (`/incidents` & `/interventions`)**:
   * Confirm A-204 incident is moved to **Resolved**.
   * View verified audit log entry with operator signature and node ack.
6. **Analytics Page (`/analytics`)**:
   * Highlight the clear `DEMO / SIMULATED` disclaimer and operational insights (*Peak demand 18:00–21:00, Room A-204 chronic waste*).
