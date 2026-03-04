/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * GlowCard – Glassmorphism card with optional neon border glow.
 * Used across all dashboard pages for a consistent cyber-water look.
 */
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'emerald' | 'cyan' | 'purple' | 'none';
  /** Enable hover lift animation */
  hover?: boolean;
  /** Delay for staggered entrance */
  delay?: number;
  onClick?: () => void;
}

const glowMap = {
  emerald: 'border-glow-emerald',
  cyan: 'border-glow-cyan',
  purple: 'shadow-[0_2px_8px_rgba(168,85,247,0.12)] border-purple-200',
  none: '',
};

export function GlowCard({
  children,
  className,
  glowColor = 'emerald',
  hover = true,
  delay = 0,
  onClick,
}: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      onClick={onClick}
      className={cn(
        'glass-card p-5 cursor-default',
        glowMap[glowColor],
        onClick && 'cursor-pointer',
        className,
      )}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </motion.div>
  );
}
