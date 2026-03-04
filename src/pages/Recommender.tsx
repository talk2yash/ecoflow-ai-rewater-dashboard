/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 5: Reuse Recommender Engine (/recommender)
 *
 * Features:
 * - Dropdown for intended reuse purpose (Agriculture, Industrial, Potable, etc.)
 * - AI recommendation with treatment level + "Match Meter" progress bar
 * - Visual why/explanation cards + comparison table vs standards
 * - Animated transitions between different reuse selections
 *
 * Context: Core logic — dynamic treatment level recommendation based on
 * reuse purpose. Goal: Recycle-Reduce-Reuse, circular economy, compliance.
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Recycle, Droplets, Factory, GlassWater, Mountain, Thermometer,
  CheckCircle2, XCircle, ArrowRight,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateReuseRecommendation } from '@/lib/mockData';
import type { ReusePurpose, ReuseRecommendation } from '@/types';

const REUSE_OPTIONS: { value: ReusePurpose; label: string; icon: typeof Droplets; description: string }[] = [
  { value: 'agriculture', label: 'Agriculture / Irrigation', icon: Droplets, description: 'Crop irrigation, landscaping' },
  { value: 'industrial', label: 'Industrial Processes', icon: Factory, description: 'Cooling, washing, process water' },
  { value: 'potable', label: 'Potable Reuse', icon: GlassWater, description: 'Drinking water after advanced treatment' },
  { value: 'groundwater_recharge', label: 'Groundwater Recharge', icon: Mountain, description: 'Aquifer replenishment' },
  { value: 'cooling_towers', label: 'Cooling Towers', icon: Thermometer, description: 'HVAC and industrial cooling' },
];

const stageLabels = {
  primary: 'Primary Treatment',
  secondary: 'Secondary Treatment',
  tertiary: 'Tertiary Treatment',
};

const stageColors = {
  primary: '#00f0ff',
  secondary: '#00ff9d',
  tertiary: '#a855f7',
};

export default function Recommender() {
  const [selectedPurpose, setSelectedPurpose] = useState<ReusePurpose | ''>('');
  const [recommendation, setRecommendation] = useState<ReuseRecommendation | null>(null);

  const handleSelect = (value: string) => {
    setSelectedPurpose(value as ReusePurpose);
    const rec = generateReuseRecommendation(value);
    setRecommendation(rec);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Reuse Recommender"
        description="AI-driven treatment level recommendation based on intended reuse"
        icon={<Recycle size={22} />}
      />

      {/* Purpose selector */}
      <GlowCard glowColor="emerald">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Select Intended Reuse Purpose</h3>
        <Select value={selectedPurpose} onValueChange={handleSelect}>
          <SelectTrigger className="w-full md:w-96" aria-label="Reuse purpose">
            <SelectValue placeholder="Choose a reuse purpose..." />
          </SelectTrigger>
          <SelectContent>
            {REUSE_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                <span className="flex items-center gap-2">
                  <opt.icon size={14} />
                  {opt.label}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Purpose options as cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4">
          {REUSE_OPTIONS.map((opt) => (
            <motion.button
              key={opt.value}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelect(opt.value)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedPurpose === opt.value
                  ? 'border-emerald-300 bg-emerald-50'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
            >
              <opt.icon
                size={20}
                className={selectedPurpose === opt.value ? 'text-emerald-600' : 'text-gray-400'}
              />
              <p className={`text-xs font-medium mt-2 ${
                selectedPurpose === opt.value ? 'text-emerald-700' : 'text-gray-600'
              }`}>
                {opt.label}
              </p>
              <p className="text-[10px] text-gray-600 mt-0.5">{opt.description}</p>
            </motion.button>
          ))}
        </div>
      </GlowCard>

      {/* Recommendation results */}
      <AnimatePresence mode="wait">
        {recommendation && (
          <motion.div
            key={selectedPurpose}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Match meter + treatment level */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlowCard glowColor="emerald">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Recommended Treatment</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: stageColors[recommendation.treatmentLevel] + '20' }}
                  >
                    {recommendation.treatmentLevel === 'primary' ? '1' :
                     recommendation.treatmentLevel === 'secondary' ? '2' : '3'}
                  </div>
                  <div>
                    <p className="text-lg font-bold" style={{ color: stageColors[recommendation.treatmentLevel] }}>
                      {stageLabels[recommendation.treatmentLevel]}
                    </p>
                    <p className="text-xs text-gray-500">
                      for {REUSE_OPTIONS.find(o => o.value === selectedPurpose)?.label}
                    </p>
                  </div>
                </div>

                {/* Match meter */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-400">Match Score</span>
                    <span className="text-sm font-bold font-mono text-emerald-600">
                      {recommendation.matchPercent}%
                    </span>
                  </div>
                  <Progress value={recommendation.matchPercent} />
                </div>
              </GlowCard>

              <GlowCard glowColor="cyan">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Why This Level?</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {recommendation.explanation}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-cyan-600">
                  <ArrowRight size={12} />
                  Circular economy approach: Recycle → Reduce → Reuse
                </div>
              </GlowCard>
            </div>

            {/* Standards comparison table */}
            <GlowCard glowColor="none">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Standards Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm" role="table">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-2 px-3 text-xs text-gray-500 uppercase">Parameter</th>
                      <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Required</th>
                      <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Achieved</th>
                      <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Unit</th>
                      <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recommendation.standards.map((std, i) => {
                      const passes = std.achieved <= std.required;
                      return (
                        <motion.tr
                          key={std.parameter}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="border-b border-gray-100"
                        >
                          <td className="py-3 px-3 text-gray-800 font-medium">{std.parameter}</td>
                          <td className="py-3 px-3 text-center text-gray-500 font-mono">{std.required}</td>
                          <td className="py-3 px-3 text-center font-mono font-bold" style={{ color: passes ? '#059669' : '#dc2626' }}>
                            {std.achieved}
                          </td>
                          <td className="py-3 px-3 text-center text-gray-500">{std.unit}</td>
                          <td className="py-3 px-3 text-center">
                            {passes ? (
                              <CheckCircle2 size={16} className="text-emerald-500 inline" />
                            ) : (
                              <XCircle size={16} className="text-red-500 inline" />
                            )}
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </GlowCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {!recommendation && (
        <GlowCard glowColor="none" className="text-center py-16">
          <Recycle size={48} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Select a reuse purpose to get AI-driven treatment recommendations</p>
        </GlowCard>
      )}
    </div>
  );
}
