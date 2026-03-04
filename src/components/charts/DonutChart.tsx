/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * DonutChart – Donut/pie chart for stage-wise breakdowns.
 */
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DonutChartProps {
  data: { name: string; value: number; color: string }[];
  size?: number;
  innerRadius?: number;
  label?: string;
}

export function DonutChart({
  data,
  size = 160,
  innerRadius = 50,
  label,
}: DonutChartProps) {
  return (
    <div className="flex flex-col items-center">
      <div style={{ width: size, height: size }} className="relative">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={innerRadius}
              outerRadius={size / 2 - 8}
              paddingAngle={3}
              dataKey="value"
              animationDuration={800}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.98)',
                border: '1px solid rgba(5,150,105,0.2)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                color: '#111827',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        {label && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-gray-400 font-medium">{label}</span>
          </div>
        )}
      </div>
    </div>
  );
}
