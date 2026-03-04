/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * StageIndicator – Treatment stage progress indicator with animated bar.
 */
import { motion } from 'framer-motion';
import type { StageData } from '@/types';

interface StageIndicatorProps {
  stage: StageData;
  onClick?: () => void;
}

export function StageIndicator({ stage, onClick }: StageIndicatorProps) {
  const statusColors = {
    running: 'bg-emerald-500 animate-pulse',
    idle: 'bg-gray-500',
    warning: 'bg-yellow-400 animate-pulse',
    error: 'bg-red-500 animate-pulse',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="glass-card p-4 w-full text-left group cursor-pointer border hover:border-emerald-200 transition-colors"
      aria-label={`${stage.label}: ${stage.progress}% complete, status ${stage.status}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${statusColors[stage.status]}`} />
          <h3 className="text-sm font-semibold text-gray-800">{stage.label}</h3>
        </div>
        <span
          className="text-sm font-mono font-bold"
          style={{ color: stage.color }}
        >
          {stage.progress}%
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-3">{stage.description}</p>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${stage.progress}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: stage.color }}
        />
      </div>
    </motion.button>
  );
}
