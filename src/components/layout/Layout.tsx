/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Layout – Root shell with Sidebar + TopBar + main content area.
 * Manages sidebar open/collapsed state responsively.
 */
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';
import { cn } from '@/lib/utils';

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 grid-bg">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />

      {/* Main content area */}
      <div className={cn('flex-1 flex flex-col min-h-0 overflow-hidden')}>
        <TopBar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 lg:pb-6" role="main">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav bar */}
      <BottomNav />
    </div>
  );
}
