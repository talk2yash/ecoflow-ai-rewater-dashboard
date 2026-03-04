/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 7: Impact & Sustainability Scorecard (/impact)
 *
 * Features:
 * - Animated counters (Water Recovered, CO₂e Saved, Plastic Reduced)
 * - Global leaderboard with mock data + badges ("Water Hero" for high recovery)
 * - Circular economy score gauge + eco-impact infographic
 * - Gamification: confetti on badges, daily streak counter
 *
 * Context: Sustainability tracking for circular water economy.
 */
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Trophy, Droplets, Leaf, TreePine, Recycle, Flame,
  Medal, Crown, Award,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { RadialGauge } from '@/components/charts/RadialGauge';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { generateImpactMetrics, generateLeaderboard } from '@/lib/mockData';
import { formatNumber } from '@/lib/utils';

export default function Impact() {
  const impact = useMemo(() => generateImpactMetrics(), []);
  const leaderboard = useMemo(() => generateLeaderboard(), []);
  const [celebratedBadge, setCelebratedBadge] = useState<string | null>(null);

  /* Animated counters */
  const waterAnim = useAnimatedCounter(impact.waterRecovered, 2000);
  const co2Anim = useAnimatedCounter(impact.co2Saved, 2000);
  const plasticAnim = useAnimatedCounter(impact.plasticReduced, 2000);
  const treesAnim = useAnimatedCounter(impact.treesEquivalent, 2000);

  const handleBadgeClick = (badgeId: string) => {
    if (celebratedBadge !== badgeId) {
      setCelebratedBadge(badgeId);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#00ff9d', '#00f0ff', '#a855f7', '#f59e0b'],
      });
    }
  };

  const rankIcons = [Crown, Medal, Award];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Impact Scorecard"
        description="Sustainability metrics and environmental impact tracking"
        icon={<Trophy size={22} />}
      />

      {/* Impact counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Water Recovered', value: waterAnim, unit: 'L', icon: Droplets, color: '#00f0ff', format: formatNumber },
          { label: 'CO₂ Saved', value: co2Anim, unit: 'kg', icon: Leaf, color: '#00ff9d', format: (v: number) => formatNumber(v, 0) },
          { label: 'Plastic Reduced', value: plasticAnim, unit: 'kg', icon: Recycle, color: '#a855f7', format: (v: number) => v.toFixed(0) },
          { label: 'Trees Equivalent', value: treesAnim, unit: '', icon: TreePine, color: '#22c55e', format: (v: number) => v.toFixed(0) },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlowCard glowColor="none">
              <div className="flex items-center gap-2 mb-2">
                <item.icon size={16} style={{ color: item.color }} />
                <p className="text-xs text-gray-500 uppercase">{item.label}</p>
              </div>
              <p className="text-2xl md:text-3xl font-bold font-mono" style={{ color: item.color }}>
                {item.format(item.value)}
                {item.unit && <span className="text-sm text-gray-500 ml-1">{item.unit}</span>}
              </p>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Circular economy score + daily streak */}
        <GlowCard glowColor="emerald" className="flex flex-col items-center" delay={0.2}>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Circular Economy Score</h3>
          <RadialGauge
            value={impact.circularEconomyScore}
            max={100}
            label="Score"
            color="#059669"
            size={180}
          />
          <div className="flex items-center gap-2 mt-4 text-center">
            <Flame size={20} className="text-orange-400" />
            <div>
              <p className="text-2xl font-bold text-orange-400 font-mono">{impact.dailyStreak}</p>
              <p className="text-xs text-gray-500">Day Streak</p>
            </div>
          </div>
        </GlowCard>

        {/* Badges */}
        <GlowCard glowColor="cyan" delay={0.3}>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Achievements & Badges</h3>
          <div className="grid grid-cols-2 gap-3">
            {impact.badges.map((badge) => (
              <motion.button
                key={badge.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => badge.earned && handleBadgeClick(badge.id)}
                className={`p-3 rounded-xl border text-center transition-all ${
                  badge.earned
                    ? 'border-emerald-200 bg-emerald-50 cursor-pointer'
                    : 'border-gray-200 bg-gray-50 opacity-50 cursor-default'
                }`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <p className={`text-xs font-medium mt-1 ${badge.earned ? 'text-gray-900' : 'text-gray-400'}`}>
                  {badge.name}
                </p>
                <p className="text-[10px] text-gray-600 mt-0.5 line-clamp-2">{badge.description}</p>
                {badge.earned && (
                  <p className="text-[10px] text-emerald-600 mt-1">✓ Earned</p>
                )}
              </motion.button>
            ))}
          </div>
        </GlowCard>

        {/* Leaderboard */}
        <GlowCard glowColor="none" delay={0.35}>
          <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Trophy size={14} className="text-yellow-500" />
            Global Leaderboard
          </h3>
          <div className="space-y-2">
            {leaderboard.map((entry, i) => {
              const RankIcon = i < 3 ? rankIcons[i] : null;
                  const rankColors = ['text-yellow-500', 'text-gray-400', 'text-amber-600'];
              return (
                <motion.div
                  key={entry.rank}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className={`flex items-center gap-3 p-2 rounded-lg ${
                    i === 0 ? 'bg-yellow-50 border border-yellow-200' :
                    i < 3 ? 'bg-gray-50' : ''
                  }`}
                >
                  <div className="w-6 text-center">
                    {RankIcon ? (
                      <RankIcon size={16} className={rankColors[i]} />
                    ) : (
                      <span className="text-xs text-gray-500 font-mono">{entry.rank}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium truncate ${i < 3 ? 'text-gray-900' : 'text-gray-500'}`}>
                      {entry.plantName}
                    </p>
                    <p className="text-[10px] text-gray-600">{entry.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-emerald-600 font-mono">{entry.recoveryRate}%</p>
                    <p className="text-[10px] text-gray-600">{entry.score} pts</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlowCard>
      </div>
    </div>
  );
}
