/**
 * ECOFLOW AI – ReWater Smart Process Dashboard
 * Mock data generators for demo mode.
 * Provides realistic wastewater treatment readings, KPIs, blockchain entries,
 * leaderboard items, and badge definitions.
 */
import type {
  SensorReading, KPIMetrics, StageData, BlockchainEntry,
  ImpactMetrics, Badge, LeaderboardEntry, OptimizerRecommendation,
  ReuseRecommendation, PredictionResult, MultiSeriesPoint,
} from '@/types';
import { generateBlockHash, randomInRange } from './utils';

/* ───────── Sensor Time-Series ───────── */
export function generateSensorReading(): SensorReading {
  return {
    timestamp: Date.now(),
    cod: randomInRange(180, 350),
    bod: randomInRange(80, 180),
    tss: randomInRange(100, 280),
    pH: randomInRange(6.5, 8.5),
    temperature: randomInRange(22, 32),
    flowRate: randomInRange(50, 150),
    dissolvedOxygen: randomInRange(2, 7),
    totalNitrogen: randomInRange(15, 45),
    totalPhosphorus: randomInRange(3, 12),
    turbidity: randomInRange(10, 80),
  };
}

/** Generate N historical data points for charts */
export function generateTimeSeries(count: number): MultiSeriesPoint[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const t = new Date(now - (count - i) * 5000);
    return {
      time: t.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      COD: Math.round(randomInRange(180, 350)),
      TSS: Math.round(randomInRange(100, 280)),
      pH: +(randomInRange(6.5, 8.5).toFixed(1)),
      Flow: Math.round(randomInRange(50, 150)),
      BOD: Math.round(randomInRange(80, 180)),
      DO: +(randomInRange(2, 7).toFixed(1)),
    };
  });
}

/* ───────── KPI Metrics ───────── */
export function generateKPIs(): KPIMetrics {
  return {
    recoveryPercent: randomInRange(82, 96),
    codReduction: randomInRange(88, 97),
    tssRemoval: randomInRange(90, 99),
    waterSavedToday: Math.round(randomInRange(45000, 120000)),
    complianceScore: Math.round(randomInRange(85, 100)),
    energyEfficiency: randomInRange(0.3, 0.8),
    chemicalSavings: randomInRange(15, 35),
  };
}

/* ───────── Stage Data ───────── */
export function getStageData(): StageData[] {
  return [
    {
      id: 'primary',
      label: 'Primary Treatment',
      description: 'Screening, sedimentation, TSS removal',
      color: '#00f0ff',
      progress: Math.round(randomInRange(70, 95)),
      status: 'running',
    },
    {
      id: 'secondary',
      label: 'Secondary Treatment',
      description: 'Biological COD/BOD reduction, activated sludge',
      color: '#00ff9d',
      progress: Math.round(randomInRange(60, 90)),
      status: 'running',
    },
    {
      id: 'tertiary',
      label: 'Tertiary Treatment',
      description: 'Advanced nutrient removal, disinfection, polishing',
      color: '#a855f7',
      progress: Math.round(randomInRange(50, 85)),
      status: 'running',
    },
  ];
}

/* ───────── Optimizer Mock ───────── */
export function generateOptimizerResults(): OptimizerRecommendation[] {
  return [
    { parameter: 'Coagulant Dosing', currentValue: 45, recommendedValue: 38, unit: 'mg/L', savingsPercent: 15.6 },
    { parameter: 'Aeration Rate', currentValue: 6.2, recommendedValue: 5.1, unit: 'm³/h', savingsPercent: 17.7 },
    { parameter: 'Polymer Dose', currentValue: 2.8, recommendedValue: 2.1, unit: 'mg/L', savingsPercent: 25.0 },
    { parameter: 'SRT (Sludge Retention)', currentValue: 12, recommendedValue: 15, unit: 'days', savingsPercent: 8.3 },
    { parameter: 'Recirculation Ratio', currentValue: 0.5, recommendedValue: 0.65, unit: 'ratio', savingsPercent: 12.1 },
    { parameter: 'UV Dose', currentValue: 40, recommendedValue: 32, unit: 'mJ/cm²', savingsPercent: 20.0 },
  ];
}

/* ───────── Prediction Mock ───────── */
export function generatePrediction(): PredictionResult {
  return {
    outletCOD: randomInRange(10, 30),
    outletTSS: randomInRange(5, 20),
    outletpH: randomInRange(6.8, 7.5),
    recoveryRate: randomInRange(88, 96),
    confidence: randomInRange(0.85, 0.97),
    featureImportance: [
      { feature: 'Inlet COD', weight: 0.32 },
      { feature: 'Flow Rate', weight: 0.24 },
      { feature: 'Temperature', weight: 0.18 },
      { feature: 'pH', weight: 0.14 },
      { feature: 'Inlet TSS', weight: 0.12 },
    ],
    complianceStatus: Math.random() > 0.2 ? 'compliant' : 'borderline',
  };
}

/* ───────── Reuse Recommendations ───────── */
export function generateReuseRecommendation(purpose: string): ReuseRecommendation {
  const map: Record<string, ReuseRecommendation> = {
    agriculture: {
      purpose: 'agriculture',
      treatmentLevel: 'secondary',
      matchPercent: 92,
      explanation: 'Secondary treatment with basic disinfection meets irrigation standards. COD < 100mg/L and TSS < 30mg/L achieved.',
      standards: [
        { parameter: 'COD', required: 100, achieved: 28, unit: 'mg/L' },
        { parameter: 'TSS', required: 30, achieved: 12, unit: 'mg/L' },
        { parameter: 'pH', required: 8.5, achieved: 7.2, unit: '' },
        { parameter: 'E. coli', required: 1000, achieved: 200, unit: 'CFU/100mL' },
      ],
    },
    industrial: {
      purpose: 'industrial',
      treatmentLevel: 'secondary',
      matchPercent: 88,
      explanation: 'Secondary treatment sufficient for cooling/washing applications. Low TSS prevents scaling.',
      standards: [
        { parameter: 'COD', required: 150, achieved: 28, unit: 'mg/L' },
        { parameter: 'TSS', required: 50, achieved: 12, unit: 'mg/L' },
        { parameter: 'Hardness', required: 200, achieved: 145, unit: 'mg/L' },
      ],
    },
    potable: {
      purpose: 'potable',
      treatmentLevel: 'tertiary',
      matchPercent: 78,
      explanation: 'Full tertiary treatment with advanced membrane filtration and disinfection required for potable reuse.',
      standards: [
        { parameter: 'COD', required: 10, achieved: 8, unit: 'mg/L' },
        { parameter: 'TSS', required: 5, achieved: 3, unit: 'mg/L' },
        { parameter: 'Turbidity', required: 1, achieved: 0.8, unit: 'NTU' },
        { parameter: 'E. coli', required: 0, achieved: 0, unit: 'CFU/100mL' },
      ],
    },
    groundwater_recharge: {
      purpose: 'groundwater_recharge',
      treatmentLevel: 'tertiary',
      matchPercent: 83,
      explanation: 'Tertiary treatment with soil-aquifer treatment provides adequate quality for groundwater recharge.',
      standards: [
        { parameter: 'COD', required: 20, achieved: 12, unit: 'mg/L' },
        { parameter: 'TN', required: 10, achieved: 8, unit: 'mg/L' },
        { parameter: 'TSS', required: 10, achieved: 6, unit: 'mg/L' },
      ],
    },
    cooling_towers: {
      purpose: 'cooling_towers',
      treatmentLevel: 'primary',
      matchPercent: 95,
      explanation: 'Primary treatment with basic filtration is sufficient. Focus on hardness and scaling prevention.',
      standards: [
        { parameter: 'TSS', required: 100, achieved: 45, unit: 'mg/L' },
        { parameter: 'pH', required: 9.0, achieved: 7.2, unit: '' },
        { parameter: 'Silica', required: 50, achieved: 22, unit: 'mg/L' },
      ],
    },
  };
  return map[purpose] || map.agriculture;
}

/* ───────── Blockchain Entries ───────── */
export function generateBlockchainEntries(count: number): BlockchainEntry[] {
  const stages: ('primary' | 'secondary' | 'tertiary')[] = ['primary', 'secondary', 'tertiary'];
  const grades: ('A' | 'B' | 'C')[] = ['A', 'A', 'B', 'A', 'A', 'B', 'C'];
  let prevHash = '0x0000000000000000';

  return Array.from({ length: count }, (_, i) => {
    const hash = generateBlockHash();
    const entry: BlockchainEntry = {
      id: `BLK-${String(i + 1).padStart(4, '0')}`,
      blockHash: hash,
      previousHash: prevHash,
      timestamp: Date.now() - (count - i) * 3600000,
      batchId: `BATCH-${String(Math.floor(i / 3) + 1).padStart(3, '0')}`,
      stage: stages[i % 3],
      qualityGrade: grades[i % grades.length],
      parameters: {
        cod: Math.round(randomInRange(10, 50)),
        tss: Math.round(randomInRange(5, 30)),
        pH: +(randomInRange(6.8, 7.6).toFixed(1)),
      },
      verifiedBy: ['AutoSensor', 'Lab Analyst', 'AI Inspector'][i % 3],
      certificateId: `CERT-${Date.now()}-${i}`,
    };
    prevHash = hash;
    return entry;
  });
}

/* ───────── Impact Metrics ───────── */
export const BADGES: Badge[] = [
  { id: 'water-hero', name: 'Water Hero', description: 'Achieved 90%+ recovery rate', icon: '💧', earned: true, earnedAt: Date.now() - 86400000 },
  { id: 'eco-warrior', name: 'Eco Warrior', description: 'Saved 100+ tons CO₂e', icon: '🌍', earned: true, earnedAt: Date.now() - 172800000 },
  { id: 'efficiency-master', name: 'Efficiency Master', description: 'Optimized 50+ processes', icon: '⚡', earned: true, earnedAt: Date.now() - 259200000 },
  { id: 'streak-star', name: 'Streak Star', description: '30-day compliance streak', icon: '🔥', earned: false },
  { id: 'innovator', name: 'Innovator', description: 'Used AI predictions 100 times', icon: '🧠', earned: false },
  { id: 'green-guardian', name: 'Green Guardian', description: 'Zero violations in 90 days', icon: '🛡️', earned: true, earnedAt: Date.now() - 345600000 },
];

export function generateImpactMetrics(): ImpactMetrics {
  return {
    waterRecovered: Math.round(randomInRange(2_500_000, 5_000_000)),
    co2Saved: Math.round(randomInRange(800, 2500)),
    plasticReduced: Math.round(randomInRange(150, 600)),
    treesEquivalent: Math.round(randomInRange(50, 200)),
    circularEconomyScore: Math.round(randomInRange(72, 95)),
    dailyStreak: Math.round(randomInRange(5, 45)),
    badges: BADGES,
  };
}

/* ───────── Leaderboard ───────── */
export function generateLeaderboard(): LeaderboardEntry[] {
  return [
    { rank: 1, plantName: 'ECOFLOW ReWater Delhi', city: 'New Delhi', recoveryRate: 96.2, score: 980 },
    { rank: 2, plantName: 'AquaPure Mumbai', city: 'Mumbai', recoveryRate: 94.8, score: 955 },
    { rank: 3, plantName: 'HydroClean Bangalore', city: 'Bangalore', recoveryRate: 93.5, score: 940 },
    { rank: 4, plantName: 'WaterWise Chennai', city: 'Chennai', recoveryRate: 91.2, score: 912 },
    { rank: 5, plantName: 'ClearFlow Hyderabad', city: 'Hyderabad', recoveryRate: 90.7, score: 905 },
    { rank: 6, plantName: 'PureStream Pune', city: 'Pune', recoveryRate: 89.4, score: 890 },
    { rank: 7, plantName: 'EcoTreat Jaipur', city: 'Jaipur', recoveryRate: 88.1, score: 875 },
    { rank: 8, plantName: 'BlueHorizon Kolkata', city: 'Kolkata', recoveryRate: 87.3, score: 860 },
  ];
}
