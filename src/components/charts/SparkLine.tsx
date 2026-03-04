/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * SparkLine – Tiny inline sparkline for trend indicators.
 */
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SparkLineProps {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
}

export function SparkLine({
  data,
  color = '#00ff9d',
  height = 30,
  width = 80,
}: SparkLineProps) {
  const chartData = data.map((value, i) => ({ i, value }));

  return (
    <div style={{ width, height }}>
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            animationDuration={500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
