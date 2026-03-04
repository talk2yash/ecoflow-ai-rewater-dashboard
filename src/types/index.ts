/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * TypeScript type definitions for the entire application.
 *
 * Covers: sensor data, treatment stages, KPIs, predictions, optimizer,
 * reuse recommendations, blockchain traceability, impact scores, and user roles.
 */

/* ───────── Treatment Stage ───────── */
export type TreatmentStage = 'primary' | 'secondary' | 'tertiary';

export interface StageData {
  id: TreatmentStage;
  label: string;
  description: string;
  color: string;
  /** 0–100 progress % */
  progress: number;
  status: 'running' | 'idle' | 'warning' | 'error';
}

/* ───────── Sensor / Process Parameters ───────── */
export interface SensorReading {
  timestamp: number;
  /** mg/L */
  cod: number;
  /** mg/L */
  bod: number;
  /** mg/L */
  tss: number;
  pH: number;
  /** °C */
  temperature: number;
  /** m³/h */
  flowRate: number;
  /** mg/L */
  dissolvedOxygen: number;
  /** mg/L */
  totalNitrogen: number;
  /** mg/L */
  totalPhosphorus: number;
  turbidity: number;
}

/* ───────── KPI Metrics ───────── */
export interface KPIMetrics {
  recoveryPercent: number;
  codReduction: number;
  tssRemoval: number;
  waterSavedToday: number; // liters
  complianceScore: number; // 0-100
  energyEfficiency: number; // kWh/m³
  chemicalSavings: number; // %
}

/* ───────── What-If / Prediction ───────── */
export interface PredictionInput {
  inletCOD: number;
  inletTSS: number;
  inletpH: number;
  inletTemp: number;
  inletFlow: number;
}

export interface PredictionResult {
  outletCOD: number;
  outletTSS: number;
  outletpH: number;
  recoveryRate: number;
  confidence: number;
  featureImportance: { feature: string; weight: number }[];
  complianceStatus: 'compliant' | 'non-compliant' | 'borderline';
}

/* ───────── Optimizer ───────── */
export interface OptimizerRecommendation {
  parameter: string;
  currentValue: number;
  recommendedValue: number;
  unit: string;
  savingsPercent: number;
}

export interface OptimizationResult {
  recommendations: OptimizerRecommendation[];
  projectedSavings: {
    chemicals: number; // %
    energy: number; // %
    time: number; // minutes
    cost: number; // USD
  };
  confidence: number;
}

/* ───────── Reuse Recommender ───────── */
export type ReusePurpose =
  | 'agriculture'
  | 'industrial'
  | 'potable'
  | 'groundwater_recharge'
  | 'cooling_towers';

export interface ReuseRecommendation {
  purpose: ReusePurpose;
  treatmentLevel: TreatmentStage;
  matchPercent: number;
  explanation: string;
  standards: { parameter: string; required: number; achieved: number; unit: string }[];
}

/* ───────── Blockchain Traceability ───────── */
export interface BlockchainEntry {
  id: string;
  blockHash: string;
  previousHash: string;
  timestamp: number;
  batchId: string;
  stage: TreatmentStage;
  qualityGrade: 'A' | 'B' | 'C' | 'D';
  parameters: Partial<SensorReading>;
  verifiedBy: string;
  certificateId: string;
}

/* ───────── Impact Scorecard ───────── */
export interface ImpactMetrics {
  waterRecovered: number; // liters
  co2Saved: number; // kg CO₂e
  plasticReduced: number; // kg
  treesEquivalent: number;
  circularEconomyScore: number; // 0-100
  dailyStreak: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: number;
}

export interface LeaderboardEntry {
  rank: number;
  plantName: string;
  city: string;
  recoveryRate: number;
  score: number;
}

/* ───────── User / Settings ───────── */
export type UserRole = 'operator' | 'regulator' | 'investor';
export type ThemeMode = 'dark' | 'light';

export interface AppSettings {
  role: UserRole;
  theme: ThemeMode;
  simulationSpeed: number; // 1x, 2x, 5x
  demoMode: boolean;
  notifications: boolean;
}

/* ───────── WebSocket Events ───────── */
export interface WSMessage {
  type: 'sensor_update' | 'alert' | 'stage_update' | 'kpi_update';
  payload: unknown;
  timestamp: number;
}

/* ───────── Chart Data Point ───────── */
export interface ChartDataPoint {
  time: string;
  value: number;
  label?: string;
}

export interface MultiSeriesPoint {
  time: string;
  [key: string]: number | string;
}
