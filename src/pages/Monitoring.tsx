/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 2: Real-Time Monitoring Dashboard (/monitoring)
 *
 * Features:
 * - Hero KPI cards with neon glow & confetti on milestones
 * - Live line/area charts for all parameters (COD/TSS/pH/flow) with streaming updates
 * - Stage-wise donut/pie charts + sparkline trends
 * - 3D molecule pop-ups on hover over contaminant values
 *
 * Context: Monitors wastewater treatment parameters in real-time across
 * Primary (TSS), Secondary (COD/BOD), Tertiary (nutrients) stages.
 */
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Activity, Droplets, FlaskConical, Gauge, ShieldCheck,
  TrendingUp, Beaker, Wind,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { KPICard } from '@/components/shared/KPICard';
import { LiveLineChart } from '@/components/charts/LiveLineChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { SparkLine } from '@/components/charts/SparkLine';
import { MoleculePopup } from '@/components/three/MoleculePopup';
import { useAppStore } from '@/stores/useAppStore';
import { formatNumber } from '@/lib/utils';
import type { StageData, MultiSeriesPoint } from '@/types';

export default function Monitoring() {
  const { kpis, currentReading, timeSeries, stages } = useAppStore();
  const [hoveredParam, setHoveredParam] = useState<string | null>(null);

  /* Chart series config */
  const chartSeries = [
    { key: 'COD', color: '#00f0ff', name: 'COD (mg/L)' },
    { key: 'TSS', color: '#00ff9d', name: 'TSS (mg/L)' },
    { key: 'BOD', color: '#a855f7', name: 'BOD (mg/L)' },
  ];

  const secondarySeries = [
    { key: 'pH', color: '#f59e0b', name: 'pH' },
    { key: 'Flow', color: '#3b82f6', name: 'Flow (m³/h)' },
    { key: 'DO', color: '#22c55e', name: 'DO (mg/L)' },
  ];

  /* Stage donut data */
  const stageDonutData = stages.map((s: StageData) => ({
    name: s.label,
    value: s.progress,
    color: s.color,
  }));

  /* Sparkline data from time series */
  const codSpark = useMemo(() => timeSeries.slice(-15).map((p: MultiSeriesPoint) => p.COD as number), [timeSeries]);
  const tssSpark = useMemo(() => timeSeries.slice(-15).map((p: MultiSeriesPoint) => p.TSS as number), [timeSeries]);
  const phSpark = useMemo(() => timeSeries.slice(-15).map((p: MultiSeriesPoint) => p.pH as number), [timeSeries]);

  /* Parameter cards with hover molecule popup */
  const paramCards = [
    { label: 'COD', value: currentReading.cod, unit: 'mg/L', icon: FlaskConical, color: '#00f0ff', spark: codSpark },
    { label: 'TSS', value: currentReading.tss, unit: 'mg/L', icon: Beaker, color: '#00ff9d', spark: tssSpark },
    { label: 'pH', value: currentReading.pH, unit: '', icon: Gauge, color: '#f59e0b', spark: phSpark },
    { label: 'DO', value: currentReading.dissolvedOxygen, unit: 'mg/L', icon: Wind, color: '#22c55e', spark: [] },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Real-Time Monitoring"
        description="Live parameters across all treatment stages"
        icon={<Activity size={22} />}
      />

      {/* Hero KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <KPICard
          title="Recovery Rate"
          value={kpis.recoveryPercent}
          unit="%"
          icon={Droplets}
          color="#00ff9d"
          milestoneThreshold={95}
        />
        <KPICard
          title="COD Reduction"
          value={kpis.codReduction}
          unit="%"
          icon={FlaskConical}
          color="#00f0ff"
          milestoneThreshold={95}
          delay={0.1}
        />
        <KPICard
          title="TSS Removal"
          value={kpis.tssRemoval}
          unit="%"
          icon={Beaker}
          color="#a855f7"
          delay={0.15}
        />
        <KPICard
          title="Water Saved"
          value={kpis.waterSavedToday}
          unit="L"
          icon={TrendingUp}
          color="#3b82f6"
          format={(v) => formatNumber(v, 0)}
          delay={0.2}
        />
        <KPICard
          title="Compliance"
          value={kpis.complianceScore}
          unit="/100"
          icon={ShieldCheck}
          color="#22c55e"
          milestoneThreshold={98}
          delay={0.25}
        />
      </div>

      {/* Parameter cards with sparklines + hoverable molecule popup */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {paramCards.map((p) => (
          <GlowCard
            key={p.label}
            glowColor="none"
            className="relative"
            delay={0.1}
          >
            <div
              className="flex items-center justify-between"
              onMouseEnter={() => setHoveredParam(p.label)}
              onMouseLeave={() => setHoveredParam(null)}
            >
              <div>
                <p className="text-xs text-gray-500 uppercase">{p.label}</p>
                <p className="text-xl font-bold font-mono" style={{ color: p.color }}>
                  {p.value.toFixed(1)}
                  <span className="text-xs text-gray-500 ml-1">{p.unit}</span>
                </p>
              </div>
              {p.spark.length > 0 && <SparkLine data={p.spark} color={p.color} />}
            </div>
            {/* 3D molecule popup on hover */}
            {hoveredParam === p.label && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -top-28 right-2 z-20"
              >
                <MoleculePopup color={p.color} />
              </motion.div>
            )}
          </GlowCard>
        ))}
      </div>

      {/* Live charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlowCard glowColor="cyan" delay={0.2}>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">COD / TSS / BOD Trends</h3>
          <LiveLineChart data={timeSeries} series={chartSeries} height={280} />
        </GlowCard>

        <GlowCard glowColor="emerald" delay={0.25}>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">pH / Flow / Dissolved Oxygen</h3>
          <LiveLineChart data={timeSeries} series={secondarySeries} height={280} />
        </GlowCard>
      </div>

      {/* Stage-wise donut */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlowCard glowColor="cyan" delay={0.3} className="flex flex-col items-center">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Stage-wise Progress</h3>
          <DonutChart data={stageDonutData} label="Stages" />
        </GlowCard>

        {stages.map((stage: StageData, i: number) => (
          <GlowCard key={stage.id} glowColor="none" delay={0.35 + i * 0.05}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stage.color }} />
              <h3 className="text-sm font-semibold text-gray-800">{stage.label}</h3>
            </div>
            <p className="text-xs text-gray-500 mb-2">{stage.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold font-mono" style={{ color: stage.color }}>
                {stage.progress}%
              </span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                stage.status === 'running' ? 'bg-green-50 text-green-700' :
                stage.status === 'warning' ? 'bg-yellow-50 text-yellow-700' :
                'bg-gray-100 text-gray-500'
              }`}>
                {stage.status}
              </span>
            </div>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}
