# 🌊 ECOFLOW AI – Smart Water Monitoring Dashboard

> **A futuristic, real-time wastewater treatment simulation & monitoring dashboard**
> Inspired by the 2025 SIH 1st-place winner EduBotX ReWater for Neilsoft PS 25259

![React 18](https://img.shields.io/badge/React-18-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.0-646cff?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-06b6d4?logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-r170-000000?logo=three.js)

---

## 🎯 Project Context

Real-time wastewater treatment simulation & monitoring across **3 stages**:
- **Primary Treatment**: TSS (Total Suspended Solids) removal via screening & sedimentation
- **Secondary Treatment**: COD/BOD (Chemical/Biological Oxygen Demand) reduction via activated sludge
- **Tertiary Treatment**: Advanced nutrient removal, disinfection, polishing

**Core Logic**: Dynamic treatment level recommendation based on reuse purpose — Agriculture, Industrial, Potable, Groundwater Recharge, Cooling Towers.

**Goal**: Recycle → Reduce → Reuse — circular economy, compliance, water conservation.

---

## 🚀 How This Frontend Beats the 2025 Winner

| Feature | 2025 Winner | ECOFLOW AI Dashboard |
|---------|-------------|---------------------|
| 3D Visualization | Basic 2D diagrams | **Three.js digital twin** with particle water flow, auto-rotate, zoom |
| Charts | Static charts | **Real-time streaming** Recharts with live data push every 2s |
| Animations | Minimal | **Framer Motion** everywhere — page transitions, stagger, hover lifts |
| Design System | Standard Bootstrap | **Glassmorphism + neon glow** cyber-water theme with custom Tailwind |
| State Management | Redux (heavy) | **Zustand** (2KB, zero boilerplate) |
| AI Predictions | Server-only | **Client-side what-if simulator** with sliders + instant predictions |
| Blockchain | Text logs | **Interactive ledger** with QR certificate generation |
| Gamification | None | **Badges, confetti, streaks**, achievement system |
| Voice | None | **Web Speech API** voice assistant reading KPI insights |
| Particles | None | **tsparticles** water ripple background across entire app |
| Performance | Full page loads | **Lazy loading**, code splitting, skeleton loaders |
| Accessibility | Basic | **ARIA labels**, keyboard nav, semantic HTML, screen reader support |

---

## 📦 Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 18 + Vite 6 + TypeScript 5.6 |
| Styling | Tailwind CSS 3.4 + shadcn/ui components |
| Animations | Framer Motion 11 + canvas-confetti |
| Charts | Recharts 2.14 (line, area, bar, radial, pie) |
| 3D | Three.js r170 + @react-three/fiber + @react-three/drei |
| State | Zustand 5 (global) + React hooks (local) |
| Data | TanStack Query ready + socket.io-client ready |
| Routing | React Router v6 + lazy loading |
| Forms | React Hook Form + Zod + Radix UI primitives |
| Icons | Lucide React 0.460 |
| QR Codes | qrcode.react 4.2 |
| Toasts | Sonner 1.7 |
| Particles | @tsparticles/react + @tsparticles/slim |

---

## 🏗️ Project Structure

```
src/
├── App.tsx                 # Root: routing, layout, providers
├── main.tsx                # Entry point
├── index.css               # Tailwind + custom cyber-water CSS
├── vite-env.d.ts
│
├── types/
│   └── index.ts            # All TypeScript interfaces/types
│
├── lib/
│   ├── utils.ts            # cn(), formatNumber, helpers
│   └── mockData.ts         # Realistic demo data generators
│
├── stores/
│   └── useAppStore.ts      # Zustand: sensors, KPIs, settings
│
├── hooks/
│   ├── useWebSocket.ts     # Real-time data streaming (demo/WS)
│   ├── useVoiceAssistant.ts# Web Speech API TTS
│   └── useAnimatedCounter.ts# Smooth number animations
│
├── components/
│   ├── layout/
│   │   ├── Layout.tsx       # Shell: sidebar + topbar + content
│   │   ├── Sidebar.tsx      # Navigation (8 tabs, collapsible)
│   │   └── TopBar.tsx       # Search, voice, stream, role badge
│   │
│   ├── ui/                  # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── slider.tsx
│   │   ├── select.tsx
│   │   ├── progress.tsx
│   │   ├── switch.tsx
│   │   └── tooltip.tsx
│   │
│   ├── shared/              # Reusable dashboard components
│   │   ├── GlowCard.tsx     # Glassmorphism card
│   │   ├── KPICard.tsx      # Hero KPI with animated counter
│   │   ├── PageHeader.tsx   # Page title + actions
│   │   ├── StageIndicator.tsx# Treatment stage progress
│   │   ├── SkeletonLoader.tsx# Loading placeholders
│   │   └── ParticleBackground.tsx # Water ripple particles
│   │
│   ├── charts/              # Recharts wrappers
│   │   ├── LiveLineChart.tsx # Streaming area chart
│   │   ├── RadialGauge.tsx   # Radial progress gauge
│   │   ├── DonutChart.tsx    # Pie/donut chart
│   │   ├── SparkLine.tsx     # Inline mini sparkline
│   │   └── BarChartComponent.tsx # Bar chart
│   │
│   └── three/               # Three.js 3D components
│       ├── PlantModel.tsx    # Full 3D digital twin
│       └── MoleculePopup.tsx # Hoverable 3D molecule
│
└── pages/                   # 8 route pages
    ├── Dashboard.tsx         # /dashboard - Digital Twin
    ├── Monitoring.tsx        # /monitoring - Real-Time Charts
    ├── Predict.tsx           # /predict - What-If Simulator
    ├── Optimize.tsx          # /optimize - Adaptive Optimizer
    ├── Recommender.tsx       # /recommender - Reuse Engine
    ├── Traceability.tsx      # /traceability - Blockchain Ledger
    ├── Impact.tsx            # /impact - Sustainability Scorecard
    └── Settings.tsx          # /settings - Control Room
```

---

## 🛠️ Setup & Run

### Prerequisites
- Node.js 18+ and npm/pnpm/yarn

### Install & Dev

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at **http://localhost:5173**

### Demo Mode
Demo mode is **ON by default** — the dashboard streams realistic mock data automatically. Toggle it in **Settings → Simulation Control**.

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

Or click: **[Deploy to Vercel](https://vercel.com/new)** → Import Git repo → Auto-detects Vite.

### Netlify
```bash
npm run build
# Deploy `dist/` folder
```

### Docker
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

---

## 🔗 Connecting to Backend API

Replace the mock data streaming in `src/hooks/useWebSocket.ts`:

```typescript
import { io } from 'socket.io-client';

const socket = io('wss://your-api.example.com');

socket.on('sensor_update', (data) => {
  useAppStore.getState().updateSensorData(data);
});
```

For REST API predictions, use TanStack Query in `/predict`:

```typescript
const { data } = useQuery({
  queryKey: ['prediction', input],
  queryFn: () => fetch('/api/predict', {
    method: 'POST',
    body: JSON.stringify(input),
  }).then(r => r.json()),
});
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| Ocean 900 | `#0a1f44` | Background, cards |
| Ocean 950 | `#060f22` | Deep background |
| Emerald | `#00ff9d` | Primary accent, success |
| Cyan | `#00f0ff` | Secondary accent, links |
| Purple | `#a855f7` | Tertiary stage, special |

### Key Visual Elements
- **Glassmorphism**: `backdrop-blur-xl` + semi-transparent backgrounds
- **Neon Glow**: `box-shadow` with colored halos
- **Water Flow**: CSS gradient animation on borders
- **Grid Background**: Subtle cyan grid pattern
- **Custom Scrollbar**: Emerald-themed narrow scrollbar

---

## 📄 License

MIT — Built for Makeathon 3.0 Competition

---

<p align="center">
  <strong>ECOFLOW AI</strong> — Recycle · Reduce · Reuse · Real-time
  <br>
  <em>Making wastewater treatment smarter, one data point at a time.</em>
</p>
