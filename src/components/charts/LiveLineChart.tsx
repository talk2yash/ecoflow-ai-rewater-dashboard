/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * LiveLineChart – Real-time streaming line/area chart using Recharts.
 * Supports multi-series data with cyber-water color scheme.
 */
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import type { MultiSeriesPoint } from '@/types';

interface LiveLineChartProps {
  data: MultiSeriesPoint[];
  series: { key: string; color: string; name: string }[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
}

export function LiveLineChart({
  data,
  series,
  height = 300,
  showGrid = true,
  showLegend = true,
}: LiveLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        {showGrid && (
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(0, 0, 0, 0.06)"
            vertical={false}
          />
        )}
        <XAxis
          dataKey="time"
          tick={{ fill: '#6b7280', fontSize: 10 }}
          tickLine={false}
          axisLine={{ stroke: 'rgba(0,0,0,0.08)' }}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: '#6b7280', fontSize: 10 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            border: '1px solid rgba(5, 150, 105, 0.2)',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            color: '#111827',
            fontSize: '12px',
          }}
          labelStyle={{ color: '#059669' }}
        />
        {showLegend && (
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '11px', color: '#9ca3af' }}
          />
        )}
        {series.map((s) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.name}
            stroke={s.color}
            fill={s.color}
            fillOpacity={0.08}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
            animationDuration={300}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}
