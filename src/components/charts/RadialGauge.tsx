/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * RadialGauge – Radial progress gauge using Recharts RadialBarChart.
 * Used in Digital Twin and Monitoring for flow rate / stage progress.
 */
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';

interface RadialGaugeProps {
  value: number;
  max?: number;
  label: string;
  color?: string;
  size?: number;
}

export function RadialGauge({
  value,
  max = 100,
  label,
  color = '#00ff9d',
  size = 140,
}: RadialGaugeProps) {
  const pct = Math.min((value / max) * 100, 100);
  const data = [{ name: label, value: pct, fill: color }];

  return (
    <div className="flex flex-col items-center" role="meter" aria-valuenow={value} aria-valuemax={max} aria-label={label}>
      <div style={{ width: size, height: size }} className="relative">
        <ResponsiveContainer>
          <RadialBarChart
            cx="50%" cy="50%"
            innerRadius="70%" outerRadius="100%"
            barSize={10}
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <RadialBar
              dataKey="value"
              cornerRadius={10}
              background={{ fill: 'rgba(0, 0, 0, 0.04)' }}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-lg font-bold font-mono"
            style={{ color, textShadow: `0 0 10px ${color}40` }}
          >
            {value.toFixed(0)}
          </span>
        </div>
      </div>
      <span className="text-xs text-gray-500 mt-1">{label}</span>
    </div>
  );
}
