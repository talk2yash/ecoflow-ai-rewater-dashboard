/**
 * Jal Mitra – Smart Water Monitoring Dashboard
 * TopBar – Top navigation bar with search, voice assistant, notifications, role badge.
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  Bell,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Search,
  UserCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/stores/useAppStore';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

interface TopBarProps {
  onMenuClick: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const { isStreaming, toggleStreaming, settings, kpis } = useAppStore();
  const { speak, stop, isSpeaking } = useVoiceAssistant();
  const [showSearch, setShowSearch] = useState(false);

  const handleVoice = () => {
    if (isSpeaking) {
      stop();
    } else {
      const msg = `Recovery rate is at ${kpis.recoveryPercent.toFixed(1)} percent. C O D reduction at ${kpis.codReduction.toFixed(1)} percent. Compliance score ${kpis.complianceScore}. Great performance today!`;
      speak(msg);
    }
  };

  const roleColors = {
    operator: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    regulator: 'bg-cyan-50 text-cyan-700 border border-cyan-200',
    investor: 'bg-purple-50 text-purple-700 border border-purple-200',
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm" role="banner">
      <div className="flex items-center justify-between h-14 px-4">
        {/* Left: Menu + Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100"
            aria-label="Toggle navigation"
          >
            <Menu size={20} />
          </button>

          {showSearch ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative w-[44vw] max-w-[250px] sm:w-[250px]"
            >
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search parameters..."
                className="w-full h-8 pl-8 pr-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-400/50"
                onBlur={() => setShowSearch(false)}
                autoFocus
              />
            </motion.div>
          ) : (
            <h1 className="hidden sm:block text-sm font-semibold text-gray-600">
              Jal <span className="text-emerald-600 font-bold">Mitra</span>
              <span className="text-gray-400 font-normal ml-2">| Smart Water Dashboard</span>
            </h1>
          )}
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSearch(!showSearch)}
            className="text-gray-400 hover:text-gray-700"
            aria-label="Search"
          >
            <Search size={16} />
          </Button>

          {/* Voice Assistant */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleVoice}
            className={cn('text-gray-400 hover:text-gray-700', isSpeaking && 'text-emerald-600 animate-pulse')}
            aria-label={isSpeaking ? 'Stop voice assistant' : 'Start voice assistant'}
          >
            {isSpeaking ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </Button>

          {/* Stream toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleStreaming}
            className={cn('text-gray-400', isStreaming ? 'text-emerald-600' : 'text-red-500')}
            aria-label={isStreaming ? 'Pause streaming' : 'Resume streaming'}
          >
            {isStreaming ? <Wifi size={16} /> : <WifiOff size={16} />}
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-700 relative" aria-label="Notifications">
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          </Button>

          {/* Role badge */}
          <div className={cn('hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize', roleColors[settings.role as UserRole])}>
            <UserCircle size={14} />
            {settings.role}
          </div>
        </div>
      </div>
    </header>
  );
}
