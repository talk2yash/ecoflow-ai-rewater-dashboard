/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * App.tsx – Root component with React Router v6 routing,
 * lazy-loaded pages, WebSocket data streaming, and particle background.
 *
 * Routes (8 tabs):
 *   /dashboard     → Live Digital Twin Plant View
 *   /monitoring    → Real-Time Monitoring Dashboard
 *   /predict       → AI Prediction & What-If Simulator
 *   /optimize      → Adaptive Optimizer Panel
 *   /recommender   → Reuse Recommender Engine
 *   /traceability  → Blockchain Traceability Ledger
 *   /impact        → Impact & Sustainability Scorecard
 *   /settings      → Control Room / Settings
 */
import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from '@/components/layout/Layout';
import { ParticleBackground } from '@/components/shared/ParticleBackground';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Skeleton } from '@/components/shared/SkeletonLoader';

/* Lazy-loaded pages for code splitting */
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Monitoring = lazy(() => import('@/pages/Monitoring'));
const Predict = lazy(() => import('@/pages/Predict'));
const Optimize = lazy(() => import('@/pages/Optimize'));
const Recommender = lazy(() => import('@/pages/Recommender'));
const Traceability = lazy(() => import('@/pages/Traceability'));
const Impact = lazy(() => import('@/pages/Impact'));
const Settings = lazy(() => import('@/pages/Settings'));

/** Page loading fallback */
function PageLoader() {
  return (
    <div className="space-y-4 p-4">
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
      <Skeleton className="h-80" />
    </div>
  );
}

/** Inner app – needs to be inside BrowserRouter for hooks */
function AppInner() {
  // Start WebSocket / demo data streaming
  useWebSocket();

  return (
    <>
      <ParticleBackground />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
          <Route path="/monitoring" element={<Suspense fallback={<PageLoader />}><Monitoring /></Suspense>} />
          <Route path="/predict" element={<Suspense fallback={<PageLoader />}><Predict /></Suspense>} />
          <Route path="/optimize" element={<Suspense fallback={<PageLoader />}><Optimize /></Suspense>} />
          <Route path="/recommender" element={<Suspense fallback={<PageLoader />}><Recommender /></Suspense>} />
          <Route path="/traceability" element={<Suspense fallback={<PageLoader />}><Traceability /></Suspense>} />
          <Route path="/impact" element={<Suspense fallback={<PageLoader />}><Impact /></Suspense>} />
          <Route path="/settings" element={<Suspense fallback={<PageLoader />}><Settings /></Suspense>} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.98)',
            border: '1px solid rgba(5, 150, 105, 0.2)',
            color: '#111827',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
          },
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}
