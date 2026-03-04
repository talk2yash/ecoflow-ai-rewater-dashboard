/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * WebSocket hook – simulates real-time data streaming in demo mode.
 * In production, replace the interval with actual socket.io-client connection.
 */
import { useEffect, useRef } from 'react';
import { useAppStore } from '@/stores/useAppStore';

export function useWebSocket() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { isStreaming, settings, updateSensorData, updateKPIs, updateStages, pushTimeSeriesPoint } = useAppStore();

  useEffect(() => {
    if (!isStreaming || !settings.demoMode) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const interval = Math.max(500, 2000 / settings.simulationSpeed);

    intervalRef.current = setInterval(() => {
      updateSensorData();
      pushTimeSeriesPoint();
      // Update KPIs and stages less frequently
      if (Math.random() > 0.7) updateKPIs();
      if (Math.random() > 0.8) updateStages();
    }, interval);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isStreaming, settings.demoMode, settings.simulationSpeed, updateSensorData, updateKPIs, updateStages, pushTimeSeriesPoint]);
}
