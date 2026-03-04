/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 8: Control Room / Settings (/settings)
 *
 * Features:
 * - User role switcher (Operator/Regulator/Investor) → conditional UI
 * - Theme toggle (dark/light), simulation speed slider, export buttons
 * - Demo mode toggle → auto-stream fake data
 * - System status overview
 *
 * Context: Configuration & control panel for the dashboard application.
 */
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, UserCircle, Palette, Gauge, Download,
  Monitor, Play, Pause, FileText, Database,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/stores/useAppStore';
import type { UserRole } from '@/types';

export default function SettingsPage() {
  const { settings, setSettings, isStreaming, toggleStreaming } = useAppStore();

  const roleDescriptions = {
    operator: 'Full access to controls, optimization, and real-time monitoring.',
    regulator: 'View-only compliance reports, traceability, and quality data.',
    investor: 'High-level KPIs, sustainability metrics, and ROI dashboards.',
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader
        title="Control Room"
        description="Configure dashboard settings, user role, and data streaming"
        icon={<SettingsIcon size={22} />}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Role */}
        <GlowCard glowColor="emerald">
          <div className="flex items-center gap-2 mb-4">
            <UserCircle size={18} className="text-emerald-600" />
            <h3 className="text-sm font-semibold text-gray-900">User Role</h3>
          </div>
          <Select
            value={settings.role}
            onValueChange={(v) => setSettings({ role: v as UserRole })}
          >
            <SelectTrigger aria-label="User role">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="operator">Operator</SelectItem>
              <SelectItem value="regulator">Regulator</SelectItem>
              <SelectItem value="investor">Investor</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500 mt-3">{roleDescriptions[settings.role as UserRole]}</p>

          {/* Role-specific cards */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {(['operator', 'regulator', 'investor'] as const).map((role) => (
              <motion.button
                key={role}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSettings({ role })}
                className={`p-3 rounded-xl border text-center capitalize text-xs font-medium transition-all ${
                  settings.role === role
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 bg-gray-50 text-gray-500'
                }`}
              >
                {role}
              </motion.button>
            ))}
          </div>
        </GlowCard>

        {/* Display Settings */}
        <GlowCard glowColor="cyan">
          <div className="flex items-center gap-2 mb-4">
            <Palette size={18} className="text-cyan-600" />
            <h3 className="text-sm font-semibold text-gray-900">Display</h3>
          </div>

          <div className="space-y-5">
            {/* Theme toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Dark Mode</p>
                <p className="text-xs text-gray-500">Optimized for low-light environments</p>
              </div>
              <Switch
                checked={settings.theme === 'dark'}
                onCheckedChange={(checked) => setSettings({ theme: checked ? 'dark' : 'light' })}
                aria-label="Toggle dark theme"
              />
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Notifications</p>
                <p className="text-xs text-gray-500">Alert on compliance breaches</p>
              </div>
              <Switch
                checked={settings.notifications}
                onCheckedChange={(checked) => setSettings({ notifications: checked })}
                aria-label="Toggle notifications"
              />
            </div>
          </div>
        </GlowCard>

        {/* Simulation Control */}
        <GlowCard glowColor="emerald">
          <div className="flex items-center gap-2 mb-4">
            <Gauge size={18} className="text-emerald-600" />
            <h3 className="text-sm font-semibold text-gray-900">Simulation Control</h3>
          </div>

          <div className="space-y-5">
            {/* Demo mode */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Demo Mode</p>
                <p className="text-xs text-gray-500">Stream simulated data</p>
              </div>
              <Switch
                checked={settings.demoMode}
                onCheckedChange={(checked) => setSettings({ demoMode: checked })}
                aria-label="Toggle demo mode"
              />
            </div>

            {/* Stream control */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Data Stream</p>
                <p className="text-xs text-gray-500">{isStreaming ? 'Live' : 'Paused'}</p>
              </div>
              <Button variant="outline" size="sm" onClick={toggleStreaming}>
                {isStreaming ? <Pause size={14} /> : <Play size={14} />}
                {isStreaming ? 'Pause' : 'Resume'}
              </Button>
            </div>

            {/* Speed */}
            <div>
              <div className="flex justify-between mb-2">
                <p className="text-sm text-gray-800">Simulation Speed</p>
                <span className="text-xs font-mono text-emerald-600">{settings.simulationSpeed}x</span>
              </div>
              <Slider
                value={[settings.simulationSpeed]}
                min={1}
                max={5}
                step={1}
                onValueChange={([v]) => setSettings({ simulationSpeed: v })}
                aria-label="Simulation speed"
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-gray-600">1x</span>
                <span className="text-[10px] text-gray-600">5x</span>
              </div>
            </div>
          </div>
        </GlowCard>

        {/* Export & System */}
        <GlowCard glowColor="none">
          <div className="flex items-center gap-2 mb-4">
            <Download size={18} className="text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-900">Export & System</h3>
          </div>

          <div className="space-y-3">
            <Button variant="secondary" className="w-full justify-start gap-2">
              <FileText size={14} /> Export Report as PDF
            </Button>
            <Button variant="secondary" className="w-full justify-start gap-2">
              <Database size={14} /> Export Data as CSV
            </Button>
            <Button variant="secondary" className="w-full justify-start gap-2">
              <Monitor size={14} /> Generate Demo Video (Preview)
            </Button>
          </div>

          {/* System info */}
          <div className="mt-5 pt-4 border-t border-gray-100 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Version</span>
              <span className="text-gray-700 font-mono">1.0.0</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Framework</span>
              <span className="text-gray-700">React 18 + Vite</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Data Points</span>
              <span className="text-emerald-600 font-mono">~2.4M/day</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Uptime</span>
              <span className="text-emerald-600 font-mono">99.97%</span>
            </div>
          </div>
        </GlowCard>
      </div>
    </div>
  );
}
