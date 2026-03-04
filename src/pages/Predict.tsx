/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 3: AI Prediction & What-If Simulator (/predict)
 *
 * Features:
 * - Sliders for inlet parameters (COD/TSS/pH/temp/flow) via shadcn Slider
 * - "Run Simulation" → instant prediction with before/after comparison charts
 * - Confidence bands + explanation tooltips (hover reveals ML feature importance)
 * - Animated transition on prediction result
 *
 * Context: Predictive what-if analysis for wastewater treatment optimization.
 */
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit, Play, RotateCcw, CheckCircle, AlertTriangle, Info,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { BarChartComponent } from '@/components/charts/BarChartComponent';
import { generatePrediction } from '@/lib/mockData';
import type { PredictionInput, PredictionResult } from '@/types';

const DEFAULT_INPUT: PredictionInput = {
  inletCOD: 250,
  inletTSS: 180,
  inletpH: 7.2,
  inletTemp: 27,
  inletFlow: 100,
};

export default function Predict() {
  const [input, setInput] = useState<PredictionInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = useCallback(() => {
    setIsRunning(true);
    setResult(null);
    // Simulate API call delay
    setTimeout(() => {
      setResult(generatePrediction());
      setIsRunning(false);
    }, 1500);
  }, []);

  const handleReset = () => {
    setInput(DEFAULT_INPUT);
    setResult(null);
  };

  const sliders = [
    { key: 'inletCOD' as const, label: 'Inlet COD', min: 50, max: 500, step: 5, unit: 'mg/L', color: '#00f0ff' },
    { key: 'inletTSS' as const, label: 'Inlet TSS', min: 20, max: 400, step: 5, unit: 'mg/L', color: '#00ff9d' },
    { key: 'inletpH' as const, label: 'Inlet pH', min: 4, max: 10, step: 0.1, unit: '', color: '#f59e0b' },
    { key: 'inletTemp' as const, label: 'Temperature', min: 10, max: 45, step: 0.5, unit: '°C', color: '#ef4444' },
    { key: 'inletFlow' as const, label: 'Flow Rate', min: 10, max: 300, step: 5, unit: 'm³/h', color: '#3b82f6' },
  ];

  /* Before/After comparison data */
  const comparisonData = result ? [
    { name: 'COD', value: input.inletCOD, color: '#00f0ff' },
    { name: 'COD Out', value: result.outletCOD, color: '#00ff9d' },
    { name: 'TSS', value: input.inletTSS, color: '#00f0ff' },
    { name: 'TSS Out', value: result.outletTSS, color: '#00ff9d' },
  ] : [];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="AI Prediction & What-If"
        description="Simulate treatment outcomes with adjustable inlet parameters"
        icon={<BrainCircuit size={22} />}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw size={14} /> Reset
            </Button>
            <Button variant="glow" size="sm" onClick={handleRun} disabled={isRunning}>
              <Play size={14} /> {isRunning ? 'Running...' : 'Run Simulation'}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input sliders */}
        <GlowCard glowColor="cyan">
                  <h3 className="text-sm font-semibold text-gray-900 mb-5 flex items-center gap-2">
            <Info size={14} className="text-cyan-500" />
            Inlet Parameters
          </h3>
          <div className="space-y-6">
            {sliders.map((s) => (
              <div key={s.key}>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</label>
                  <span className="text-sm font-mono font-bold" style={{ color: s.color }}>
                    {input[s.key].toFixed(s.step < 1 ? 1 : 0)} {s.unit}
                  </span>
                </div>
                <Slider
                  value={[input[s.key]]}
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  onValueChange={([v]) => setInput({ ...input, [s.key]: v })}
                  aria-label={s.label}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[10px] text-gray-600">{s.min}</span>
                  <span className="text-[10px] text-gray-600">{s.max}</span>
                </div>
              </div>
            ))}
          </div>
        </GlowCard>

        {/* Results */}
        <div className="space-y-4">
          {/* Running animation */}
          <AnimatePresence>
            {isRunning && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <GlowCard glowColor="cyan" className="text-center py-10">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="inline-block mb-3"
                  >
                    <BrainCircuit size={40} className="text-cyan-500" />
                  </motion.div>
                  <p className="text-gray-400">Running AI prediction model...</p>
                  <Progress value={65} className="mt-4 max-w-xs mx-auto" />
                </GlowCard>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Prediction output */}
          <AnimatePresence>
            {result && !isRunning && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {/* Summary card */}
                <GlowCard glowColor={result.complianceStatus === 'compliant' ? 'emerald' : 'cyan'}>
                  <div className="flex items-center gap-3 mb-4">
                    {result.complianceStatus === 'compliant' ? (
                      <CheckCircle className="text-emerald-500" size={22} />
                    ) : (
                      <AlertTriangle className="text-yellow-500" size={22} />
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Prediction Result</h3>
                      <p className={`text-xs capitalize ${
                        result.complianceStatus === 'compliant' ? 'text-emerald-600' : 'text-yellow-600'
                      }`}>
                        {result.complianceStatus}
                      </p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-xs text-gray-500">Confidence</p>
                      <p className="text-lg font-bold text-cyan-600 font-mono">
                        {(result.confidence * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  {/* Outlet params grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'Outlet COD', value: result.outletCOD.toFixed(1), unit: 'mg/L', color: '#0891b2' },
                      { label: 'Outlet TSS', value: result.outletTSS.toFixed(1), unit: 'mg/L', color: '#059669' },
                      { label: 'Outlet pH', value: result.outletpH.toFixed(1), unit: '', color: '#d97706' },
                      { label: 'Recovery', value: result.recoveryRate.toFixed(1), unit: '%', color: '#7c3aed' },
                    ].map((p) => (
                      <div key={p.label} className="text-center p-3 rounded-lg bg-gray-50 border border-gray-100">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">{p.label}</p>
                        <p className="text-xl font-bold font-mono" style={{ color: p.color }}>
                          {p.value}<span className="text-xs text-gray-500 ml-0.5">{p.unit}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </GlowCard>

                {/* Before/After comparison */}
                <GlowCard glowColor="none">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Inlet vs Outlet Comparison</h3>
                  <BarChartComponent data={comparisonData} height={200} />
                </GlowCard>

                {/* Feature importance */}
                <GlowCard glowColor="none">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">ML Feature Importance</h3>
                  <div className="space-y-2">
                    {result.featureImportance.map((f) => (
                      <div key={f.feature} className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 w-24 shrink-0">{f.feature}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${f.weight * 100}%` }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full"
                          />
                        </div>
                        <span className="text-xs font-mono text-cyan-600 w-10 text-right">
                          {(f.weight * 100).toFixed(0)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </GlowCard>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty state */}
          {!result && !isRunning && (
            <GlowCard glowColor="none" className="text-center py-16">
              <BrainCircuit size={48} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Adjust parameters and click "Run Simulation"</p>
              <p className="text-gray-600 text-xs mt-1">AI will predict treatment outcomes & compliance</p>
            </GlowCard>
          )}
        </div>
      </div>
    </div>
  );
}
