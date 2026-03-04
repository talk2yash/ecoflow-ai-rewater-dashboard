/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 4: Adaptive Optimizer Panel (/optimize)
 *
 * Features:
 * - One-click "Optimize" button → recommended params in diff table
 * - Projected savings charts (chemicals/energy/time) + cost-benefit calculator
 * - Animated progress bar during optimization
 * - Before vs After diff highlighting
 *
 * Context: AI-driven adaptive optimization for chemical dosing, aeration,
 * sludge retention, and energy usage in wastewater treatment.
 */
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gauge, Sparkles, ArrowRight, TrendingDown, Zap, Clock, DollarSign,
  Download,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BarChartComponent } from '@/components/charts/BarChartComponent';
import { generateOptimizerResults } from '@/lib/mockData';
import type { OptimizerRecommendation } from '@/types';

export default function Optimize() {
  const [recommendations, setRecommendations] = useState<OptimizerRecommendation[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleOptimize = useCallback(() => {
    setIsOptimizing(true);
    setProgress(0);
    setRecommendations([]);

    // Simulate optimization steps
    const steps = [15, 35, 55, 75, 90, 100];
    steps.forEach((step, i) => {
      setTimeout(() => {
        setProgress(step);
        if (step === 100) {
          setTimeout(() => {
            setRecommendations(generateOptimizerResults());
            setIsOptimizing(false);
          }, 400);
        }
      }, (i + 1) * 500);
    });
  }, []);

  /* Projected savings */
  const totalSavings = recommendations.reduce((acc, r) => acc + r.savingsPercent, 0);
  const avgSavings = recommendations.length > 0 ? totalSavings / recommendations.length : 0;

  const savingsChart = [
    { name: 'Chemicals', value: avgSavings * 1.2, color: '#00ff9d' },
    { name: 'Energy', value: avgSavings * 0.9, color: '#00f0ff' },
    { name: 'Time', value: avgSavings * 0.7, color: '#a855f7' },
    { name: 'Cost', value: avgSavings * 1.1, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Adaptive Optimizer"
        description="AI-powered process optimization for maximum efficiency"
        icon={<Gauge size={22} />}
        actions={
          <Button
            variant="glow"
            size="lg"
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="w-full sm:min-w-[180px] sm:w-auto"
          >
            <Sparkles size={16} />
            {isOptimizing ? 'Optimizing...' : 'Run Optimizer'}
          </Button>
        }
      />

      {/* Optimization progress */}
      <AnimatePresence>
        {isOptimizing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <GlowCard glowColor="cyan" className="text-center py-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="inline-block mb-4"
              >
                <Gauge size={36} className="text-cyan-500" />
              </motion.div>
              <p className="text-gray-900 font-medium mb-2">
                Analyzing process parameters...
              </p>
              <p className="text-gray-500 text-sm mb-4">
                {progress < 50 ? 'Collecting sensor data' :
                 progress < 80 ? 'Running optimization model' :
                 'Generating recommendations'}
              </p>
              <Progress value={progress} className="max-w-md mx-auto" />
              <p className="text-xs text-gray-500 mt-2">{progress}% complete</p>
            </GlowCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      {recommendations.length > 0 && !isOptimizing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Summary KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Chemical Savings', value: `${(avgSavings * 1.2).toFixed(1)}%`, icon: TrendingDown, color: '#00ff9d' },
              { label: 'Energy Savings', value: `${(avgSavings * 0.9).toFixed(1)}%`, icon: Zap, color: '#00f0ff' },
              { label: 'Time Saved', value: `${Math.round(avgSavings * 2.5)} min`, icon: Clock, color: '#a855f7' },
              { label: 'Cost Reduction', value: `$${Math.round(avgSavings * 45)}`, icon: DollarSign, color: '#f59e0b' },
            ].map((kpi) => (
              <GlowCard key={kpi.label} glowColor="none">
                <div className="flex items-center gap-2 mb-1">
                  <kpi.icon size={14} style={{ color: kpi.color }} />
                  <p className="text-xs text-gray-500 uppercase">{kpi.label}</p>
                </div>
                <p className="text-2xl font-bold font-mono" style={{ color: kpi.color }}>
                  {kpi.value}
                </p>
              </GlowCard>
            ))}
          </div>

          {/* Diff table */}
          <GlowCard glowColor="emerald">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Recommended Adjustments</h3>
              <Button variant="outline" size="sm">
                <Download size={14} /> Export
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm" role="table">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 px-3 text-xs text-gray-500 uppercase">Parameter</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Current</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase"></th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Recommended</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Unit</th>
                    <th className="text-right py-2 px-3 text-xs text-gray-500 uppercase">Savings</th>
                  </tr>
                </thead>
                <tbody>
                  {recommendations.map((rec, i) => {
                    const isDecrease = rec.recommendedValue < rec.currentValue;
                    return (
                      <motion.tr
                        key={rec.parameter}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-3 text-gray-800 font-medium">{rec.parameter}</td>
                        <td className="py-3 px-3 text-center text-gray-500 font-mono">
                          {rec.currentValue}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <ArrowRight size={14} className={isDecrease ? 'text-emerald-500' : 'text-cyan-600'} />
                        </td>
                        <td className="py-3 px-3 text-center font-mono font-bold" style={{ color: isDecrease ? '#059669' : '#0891b2' }}>
                          {rec.recommendedValue}
                        </td>
                        <td className="py-3 px-3 text-center text-gray-500">
                          {rec.unit}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                            {rec.savingsPercent.toFixed(1)}%
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlowCard>

          {/* Savings chart */}
          <GlowCard glowColor="cyan">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Projected Savings Breakdown</h3>
            <BarChartComponent data={savingsChart} height={220} />
          </GlowCard>
        </motion.div>
      )}

      {/* Empty state */}
      {recommendations.length === 0 && !isOptimizing && (
        <GlowCard glowColor="none" className="text-center py-16">
          <Gauge size={48} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Click "Run Optimizer" to analyze and optimize process parameters</p>
          <p className="text-gray-600 text-xs mt-1">AI will recommend dosing, aeration, and retention adjustments</p>
        </GlowCard>
      )}
    </div>
  );
}
