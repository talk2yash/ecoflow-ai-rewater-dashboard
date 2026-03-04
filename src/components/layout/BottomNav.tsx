/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * BottomNav – Persistent mobile bottom navigation bar (visible on < lg screens).
 * Shows 5 key tabs with active state highlighting.
 */
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Activity,
  BrainCircuit,
  Recycle,
  LayoutGrid,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const BOTTOM_NAV_ITEMS = [
  { to: '/dashboard',   label: 'Twin',     icon: LayoutDashboard },
  { to: '/monitoring',  label: 'Monitor',  icon: Activity },
  { to: '/predict',     label: 'Predict',  icon: BrainCircuit },
  { to: '/recommender', label: 'Reuse',    icon: Recycle },
  { to: '/optimize',    label: 'Optimize', icon: LayoutGrid },
] as const;

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200 shadow-[0_-2px_12px_rgba(0,0,0,0.07)] pb-safe"
      aria-label="Mobile navigation"
    >
      <div className="flex items-stretch h-16">
        {BOTTOM_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors duration-200 select-none',
                isActive ? 'text-emerald-600' : 'text-gray-400 active:text-gray-600',
              )
            }
            aria-label={label}
          >
            {({ isActive }) => (
              <>
                <div
                  className={cn(
                    'p-1.5 rounded-xl transition-all duration-200',
                    isActive ? 'bg-emerald-50 scale-110' : 'scale-100',
                  )}
                >
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
                </div>
                <span className={isActive ? 'font-semibold' : ''}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
