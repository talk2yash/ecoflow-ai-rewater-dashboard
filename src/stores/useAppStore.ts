/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Zustand global state store.
 * Manages: sensor data stream, KPIs, settings, stages, demo mode.
 */
import { create } from 'zustand';
import type {
  SensorReading, KPIMetrics, StageData, AppSettings,
  MultiSeriesPoint,
} from '@/types';
import { generateSensorReading, generateKPIs, getStageData, generateTimeSeries } from '@/lib/mockData';

interface AppState {
  /* Real-time sensor */
  currentReading: SensorReading;
  timeSeries: MultiSeriesPoint[];
  /* KPIs */
  kpis: KPIMetrics;
  /* Treatment stages */
  stages: StageData[];
  /* Settings */
  settings: AppSettings;
  /* Streaming control */
  isStreaming: boolean;
  /** Actions */
  updateSensorData: () => void;
  updateKPIs: () => void;
  updateStages: () => void;
  setSettings: (partial: Partial<AppSettings>) => void;
  toggleStreaming: () => void;
  pushTimeSeriesPoint: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  currentReading: generateSensorReading(),
  timeSeries: generateTimeSeries(30),
  kpis: generateKPIs(),
  stages: getStageData(),
  settings: {
    role: 'operator',
    theme: 'dark',
    simulationSpeed: 1,
    demoMode: true,
    notifications: true,
  },
  isStreaming: true,

  updateSensorData: () => {
    set({ currentReading: generateSensorReading() });
  },

  updateKPIs: () => {
    set({ kpis: generateKPIs() });
  },

  updateStages: () => {
    set({ stages: getStageData() });
  },

  setSettings: (partial) => {
    set((state) => ({
      settings: { ...state.settings, ...partial },
    }));
  },

  toggleStreaming: () => {
    set((state) => ({ isStreaming: !state.isStreaming }));
  },

  pushTimeSeriesPoint: () => {
    const reading = get().currentReading;
    const t = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    const point: MultiSeriesPoint = {
      time: t,
      COD: Math.round(reading.cod),
      TSS: Math.round(reading.tss),
      pH: +(reading.pH.toFixed(1)),
      Flow: Math.round(reading.flowRate),
      BOD: Math.round(reading.bod),
      DO: +(reading.dissolvedOxygen.toFixed(1)),
    };
    set((state) => ({
      timeSeries: [...state.timeSeries.slice(-59), point],
    }));
  },
}));
