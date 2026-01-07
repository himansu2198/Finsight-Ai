import React from 'react';
import {
  BarChart as RechartsBar,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { CHART_COLORS } from '@/utils/constants';

interface BarConfig {
  key: string;
  color: string;
  name: string;
}

interface BarChartProps {
  data: any[];
  xKey: string;
  bars: BarConfig[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  stacked?: boolean;
  gradient?: boolean;
}


const formatCurrency = (value: number): string => {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(1)}Cr`;
  } else if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`;
  } else if (value >= 1000) {
    return `₹${(value / 1000).toFixed(1)}K`;
  }
  return `₹${value}`;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="glass-card p-3 rounded-xl border border-slate-800 shadow-2xl animate-scale-in">
      <p className="text-sm font-medium text-slate-100 mb-2">{label}</p>
      {payload.map((entry: any, index: number) => (
        <div key={index} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-slate-400">{entry.name}</span>
          </div>
          <span className="text-sm font-semibold text-slate-100">
            {typeof entry.value === 'number'
              ? formatCurrency(entry.value)
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const BarChart: React.FC<BarChartProps> = ({
  data,
  xKey,
  bars,
  height = 300,
  showGrid = true,
  showLegend = true,
  stacked = false,
  gradient = false,
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBar
        data={data}
        margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
      >
        {gradient && (
          <defs>
            {bars.map((bar, index) => (
              <linearGradient
                key={index}
                id={`gradient-${bar.key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={bar.color} stopOpacity={0.9} />
                <stop offset="100%" stopColor={bar.color} stopOpacity={0.6} />
              </linearGradient>
            ))}
          </defs>
        )}
        {showGrid && (
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgb(51, 65, 85)"
            strokeOpacity={0.3}
            vertical={false}
          />
        )}
        <XAxis
          dataKey={xKey}
          stroke="rgb(148, 163, 184)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          dy={10}
        />
        <YAxis
          stroke="rgb(148, 163, 184)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={formatCurrency}
          dx={-10}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(71, 85, 105, 0.1)' }} />
        {showLegend && (
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '12px',
            }}
            iconType="circle"
            iconSize={8}
          />
        )}
        {bars.map((bar, index) => (
          <Bar
            key={index}
            dataKey={bar.key}
            fill={gradient ? `url(#gradient-${bar.key})` : bar.color}
            name={bar.name}
            radius={[8, 8, 0, 0]}
            stackId={stacked ? 'stack' : undefined}
          >
            {!stacked &&
              data.map((entry, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={
                    gradient
                      ? `url(#gradient-${bar.key})`
                      : CHART_COLORS[idx % CHART_COLORS.length]
                  }
                  className="hover:opacity-80 transition-opacity duration-200"
                />
              ))}
          </Bar>
        ))}
      </RechartsBar>
    </ResponsiveContainer>
  );
};

export default BarChart;