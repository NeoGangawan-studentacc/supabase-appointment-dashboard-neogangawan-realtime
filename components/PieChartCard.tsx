
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '../types';

interface PieChartCardProps {
  title: string;
  data: ChartDataPoint[];
}

const COLORS = ['#9146FF', '#F92672', '#06b6d4', '#f97316', '#10b981', '#3b82f6', '#f59e0b'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-twitch-bg p-2 border border-twitch-border rounded-md shadow-lg">
        <p className="text-twitch-text-primary">{`${payload[0].name} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const PieChartCard: React.FC<PieChartCardProps> = ({ title, data }) => {
  if (!data || data.length === 0) {
    return (
        <div className="bg-twitch-surface p-6 rounded-2xl shadow-lg border border-twitch-border flex flex-col items-center justify-center min-h-[400px]">
            <h3 className="text-xl font-bold text-twitch-text-primary mb-4">{title}</h3>
            <p className="text-twitch-text-secondary">No data available for this chart.</p>
        </div>
    );
  }
  
  return (
    <div className="bg-twitch-surface p-6 rounded-2xl shadow-lg border border-twitch-border animate-slide-in-up">
      <h3 className="text-xl font-bold text-twitch-text-primary mb-4 text-center">{title}</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieChartCard;