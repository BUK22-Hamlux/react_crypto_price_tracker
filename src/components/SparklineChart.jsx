import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function SparklineChart({ data, positive }) {
  if (!data || data.length === 0) return null;
  const chartData = data.map((price, i) => ({ i, price }));
  return (
    <ResponsiveContainer width="100%" height={48}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="price"
          stroke={positive ? '#10b981' : '#ef4444'}
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
