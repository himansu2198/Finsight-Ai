import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { CHART_COLORS } from '@/utils/constants';

interface DonutChartProps {
  data: any[];
  dataKey?: string;
  nameKey?: string;
  colors?: string[];
  height?: number;
  showLegend?: boolean;
  innerRadius?: number;
  outerRadius?: number;
  centerContent?: {
    value: string;
    label: string;
  };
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

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="glass-card p-3 rounded-xl border border-slate-800 shadow-2xl animate-scale-in">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-100">{payload[0].name}</p>
        <p className="text-lg font-bold text-slate-100">
          {typeof payload[0].value === 'number'
            ? formatCurrency(payload[0].value)
            : payload[0].value}
        </p>
        {payload[0].payload.percentage && (
          <p className="text-xs text-slate-400">
            {payload[0].payload.percentage}% of total
          </p>
        )}
      </div>
    </div>
  );
};

const DonutChart: React.FC<DonutChartProps> = ({
  data,
  dataKey = 'value',
  nameKey = 'name',
  colors = CHART_COLORS,
  height = 300,
  showLegend = true,
  innerRadius = 60,
  outerRadius = 100,
  centerContent,
}) => {
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            fill="#8884d8"
            paddingAngle={3}
            dataKey={dataKey}
            nameKey={nameKey}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
                className="hover:opacity-80 transition-opacity duration-200"
                strokeWidth={0}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          {showLegend && (
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{
                fontSize: '12px',
                paddingTop: '10px',
              }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>

      {/* Center Content */}
      {centerContent && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <div className="text-3xl font-bold gradient-text">
            {centerContent.value}
          </div>
          <div className="text-sm text-slate-400 mt-1">
            {centerContent.label}
          </div>
        </div>
      )}
    </div>
  );
};

export default DonutChart;