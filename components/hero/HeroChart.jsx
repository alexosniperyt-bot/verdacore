"use client";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";

const data = [
  { value: 20 },
  { value: 28 },
  { value: 24 },
  { value: 35 },
  { value: 48 },
  { value: 44 },
  { value: 60 },
  { value: 75 },
];

export default function HeroChart() {
  return (
    <div className="h-36 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="petGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A3E635" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#A3E635" stopOpacity={0} />
            </linearGradient>
          </defs>

          <Area
            type="monotone"
            dataKey="value"
            stroke="#A3E635"
            strokeWidth={3}
            fill="url(#petGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}