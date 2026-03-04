/**
 * Jal Mitra – Smart Water Monitoring Dashboard
 * Sidebar – Main navigation sidebar with cyber-water styling.
 * Responsive: collapses to icon-only on mobile, full on desktop.
 * 8 route tabs + branding header + live status indicator.
 */
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Activity,
  BrainCircuit,
  Gauge,
  Recycle,
  ShieldCheck,
  Trophy,
  Settings,
  Droplets,
  X,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/stores/useAppStore';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Digital Twin', icon: LayoutDashboard },
  { to: '/monitoring', label: 'Monitoring', icon: Activity },
  { to: '/predict', label: 'AI Predict', icon: BrainCircuit },
  { to: '/optimize', label: 'Optimizer', icon: Gauge },
  { to: '/recommender', label: 'Recommender', icon: Recycle },
  { to: '/traceability', label: 'Traceability', icon: ShieldCheck },
  { to: '/impact', label: 'Impact', icon: Trophy },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ isOpen, onClose, collapsed, onToggleCollapse }: SidebarProps) {
  const { isStreaming } = useAppStore();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <motion.aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full flex flex-col',
          'bg-white border-r border-gray-200 shadow-sm',
          'transition-all duration-300 ease-out',
          collapsed ? 'w-[68px]' : 'w-64',
          /* Mobile: off-canvas */
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:translate-x-0 lg:relative',
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Header / Branding */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className={cn('flex items-center gap-2', collapsed && 'justify-center w-full')}>
            <div className="relative">
              <Droplets className="text-emerald-600" size={26} />
              {/* Pulse ring */}
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-sm font-bold text-gray-900 leading-tight">
                  Jal <span className="text-emerald-600">Mitra</span>
                </h2>
                <p className="text-[10px] text-gray-400">Smart Water Dashboard</p>
              </motion.div>
            )}
          </div>
          {/* Close button on mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1 text-gray-400 hover:text-gray-700"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1 no-scrollbar">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  collapsed && 'justify-center px-2',
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100',
                )
              }
              aria-label={label}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-3 border-t border-gray-100 space-y-2">
          {/* Live status */}
          <div className={cn('flex items-center gap-2 px-2', collapsed && 'justify-center')}>
            <div className={cn('w-2 h-2 rounded-full', isStreaming ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400')} />
            {!collapsed && (
              <span className="text-xs text-gray-500">
                {isStreaming ? 'Live Streaming' : 'Paused'}
              </span>
            )}
          </div>

          {/* Collapse toggle (desktop only) */}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex items-center justify-center w-full p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft
              size={16}
              className={cn('transition-transform', collapsed && 'rotate-180')}
            />
            {!collapsed && <span className="text-xs ml-2">Collapse</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
