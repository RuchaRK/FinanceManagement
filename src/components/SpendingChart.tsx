import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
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

export const SpendingChart = () => {
  const [range, setRange] = useState("7d");
  const { data, isError, error, isPending } = useQuery({
    queryKey: ["SpendingChart", range],
    queryFn: async (): Promise<SpendingPoint[]> => {
      const response = await fetch(`/api/dashboard/spending?range=${range}`);
      const result = response.json();
      if (!response.ok) {
        throw new Error("Request Failed");
      }
      return result;
    },
  });

  if (isPending) {
    return <h2>Loading .....</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <div>
      {data.length === 0 ? (
        <h2>No Data to load yet...</h2>
      ) : (
        <div style={{ width: "100%", height: 300 }}>
          <select onChange={(e) => setRange(e.target.value)} value={range}>
            <option value="7d">7d</option>
            <option value="30d">30d</option>
            <option value="90d"> 90d</option>
          </select>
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
      )}
    </div>
  );
};
