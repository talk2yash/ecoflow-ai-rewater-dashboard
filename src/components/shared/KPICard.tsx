/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * KPICard – Hero KPI card with animated counter, icon, and neon glow.
 * Triggers confetti on milestone values.
 */
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import type { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: number;
  unit?: string;
  icon: LucideIcon;
  color?: string;
  format?: (v: number) => string;
  /** Threshold to trigger confetti celebration */
  milestoneThreshold?: number;
  delay?: number;
}

export function KPICard({
  title,
  value,
  unit = '',
  icon: Icon,
  color = '#00ff9d',
  format,
  milestoneThreshold,
  delay = 0,
}: KPICardProps) {
  const animValue = useAnimatedCounter(value);
  const prevValue = useRef(value);
  const cardRef = useRef<HTMLDivElement>(null);

  // Confetti on milestone
  useEffect(() => {
    if (
      milestoneThreshold &&
      value >= milestoneThreshold &&
      prevValue.current < milestoneThreshold &&
      cardRef.current
    ) {
      const rect = cardRef.current.getBoundingClientRect();
      confetti({
        particleCount: 60,
        spread: 50,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#00ff9d', '#00f0ff', '#a855f7'],
        gravity: 0.8,
      });
    }
    prevValue.current = value;
  }, [value, milestoneThreshold]);

  const displayValue = format ? format(animValue) : animValue.toFixed(1);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-card p-3 sm:p-5 relative overflow-hidden group"
      role="status"
      aria-label={`${title}: ${displayValue}${unit}`}
    >
      {/* Background glow */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
        style={{ backgroundColor: color }}
      />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
            {title}
          </p>
          <p
            className="text-2xl sm:text-3xl font-bold font-mono"
            style={{ color, textShadow: `0 0 20px ${color}40` }}
          >
            {displayValue}
            {unit && <span className="text-sm sm:text-lg ml-1 text-gray-400">{unit}</span>}
          </p>
        </div>
        <div
          className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-2.5"
        >
          <Icon size={22} style={{ color }} aria-hidden="true" />
        </div>
      </div>

      {/* Subtle water-flow animation at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 water-gradient" />
    </motion.div>
  );
}
