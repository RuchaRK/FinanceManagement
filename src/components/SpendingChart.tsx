import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type SpendingPoint = {
  day: string;
  amount: number;
};

const data: Array<SpendingPoint> = [
  { day: "Mon", amount: 400 },
  { day: "Tue", amount: 300 },
  { day: "Wed", amount: 650 },
  { day: "Thu", amount: 500 },
];

export const SpendingChart = () => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
