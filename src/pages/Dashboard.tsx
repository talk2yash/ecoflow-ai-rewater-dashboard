/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 1: Live Digital Twin Plant View (/dashboard)
 *
 * Features:
 * - Animated 3D plant model using Three.js + @react-three/fiber
 * - Flowing water particles (color-coded: inlet gray → treated blue/green)
 * - Real-time gauges (flow rate, stage progress) via Recharts RadialBar
 * - Clickable treatment stages with Framer Motion zoom transitions
 * - Real-time KPI strip across top
 *
 * Context: Wastewater treatment simulation across 3 stages —
 * Primary (TSS), Secondary (COD/BOD), Tertiary (nutrients/advanced).
 */
import { Suspense } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Droplets, Zap, ThermometerSun, Waves } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { KPICard } from '@/components/shared/KPICard';
import { StageIndicator } from '@/components/shared/StageIndicator';
import { PlantModel } from '@/components/three/PlantModel';
import { RadialGauge } from '@/components/charts/RadialGauge';
import { Skeleton } from '@/components/shared/SkeletonLoader';
import { useAppStore } from '@/stores/useAppStore';

export default function Dashboard() {
  const { currentReading, kpis, stages } = useAppStore();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Live Digital Twin"
        description="Real-time 3D visualization of the wastewater treatment plant"
        icon={<LayoutDashboard size={22} />}
      />

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard
          title="Recovery Rate"
          value={kpis.recoveryPercent}
          unit="%"
          icon={Droplets}
          color="#00ff9d"
          milestoneThreshold={95}
          delay={0}
        />
        <KPICard
          title="Flow Rate"
          value={currentReading.flowRate}
          unit="m³/h"
          icon={Waves}
          color="#00f0ff"
          delay={0.1}
        />
        <KPICard
          title="Energy Efficiency"
          value={kpis.energyEfficiency}
          unit="kWh/m³"
          icon={Zap}
          color="#a855f7"
          format={(v) => v.toFixed(2)}
          delay={0.2}
        />
        <KPICard
          title="Temperature"
          value={currentReading.temperature}
          unit="°C"
          icon={ThermometerSun}
          color="#f59e0b"
          format={(v) => v.toFixed(1)}
          delay={0.3}
        />
      </div>

      {/* 3D Plant Model */}
      <GlowCard glowColor="cyan" className="p-0 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">3D Plant Overview</h2>
          <p className="text-xs text-gray-500">Interactive — drag to rotate, scroll to zoom</p>
        </div>
        <Suspense fallback={<Skeleton className="h-[400px] md:h-[500px]" />}>
          <PlantModel />
        </Suspense>
      </GlowCard>

      {/* Stage cards + gauges row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Treatment stages */}
        <GlowCard glowColor="emerald" delay={0.2}>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Treatment Stages</h3>
          <div className="space-y-3">
            {stages.map((stage) => (
              <StageIndicator key={stage.id} stage={stage} />
            ))}
          </div>
        </GlowCard>

        {/* Real-time gauges */}
        <GlowCard glowColor="cyan" delay={0.3}>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Process Gauges</h3>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 gap-4"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            <RadialGauge value={currentReading.cod} max={400} label="COD (mg/L)" color="#00f0ff" />
            <RadialGauge value={currentReading.tss} max={300} label="TSS (mg/L)" color="#00ff9d" />
            <RadialGauge value={currentReading.pH} max={14} label="pH" color="#a855f7" />
            <RadialGauge value={currentReading.dissolvedOxygen} max={10} label="DO (mg/L)" color="#f59e0b" />
            <RadialGauge value={kpis.complianceScore} max={100} label="Compliance" color="#22c55e" />
            <RadialGauge value={currentReading.turbidity} max={100} label="Turbidity" color="#ef4444" />
          </motion.div>
        </GlowCard>
      </div>
    </div>
  );
}
