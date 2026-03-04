/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Utility functions: className merger (shadcn-compatible) + helpers.
 */
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind class names without conflicts */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format large numbers with SI suffixes */
export function formatNumber(n: number, decimals = 1): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(decimals) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(decimals) + 'K';
  return n.toFixed(decimals);
}

/** Generate a pseudo-random block hash */
export function generateBlockHash(): string {
  return '0x' + Array.from({ length: 16 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

/** Clamp a value between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** Random float in range */
export function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/** Format timestamp */
export function formatTimestamp(ts: number): string {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
}

/** Compliance color helper */
export function complianceColor(score: number): string {
  if (score >= 90) return '#00ff9d';
  if (score >= 70) return '#00f0ff';
  if (score >= 50) return '#ffaa00';
  return '#ff4444';
}
