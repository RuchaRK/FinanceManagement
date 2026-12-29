import { useQuery } from "@tanstack/react-query";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Legend } from "recharts";

type CategoryPoint = {
  category: string;
  amount: number;
};

const COLORS = [
  "var(--green-dark)",
  "var(--green-light)",
  "var(--gray)",
  "var(--black)",
];

export const CategoryChart = () => {
  const { data, isError, error, isPending } = useQuery({
    queryKey: ["CategoryChart"],
    queryFn: async (): Promise<CategoryPoint[]> => {
      const response = await fetch("/api/dashboard/categories");
      const result = response.json();

      if (!response.ok) {
        throw new Error("Request Failed");
      }

      return result;
    },
  });

  if (isPending) {
    return <h2>Chill dude data still loading....</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  const slices = data.map((item, index) => ({
    ...item,
    fill: COLORS[index % COLORS.length],
  }));

  return (
    <div>
      {data.length === 0 ? (
        <h2>No data to show yet...</h2>
      ) : (
        <div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={slices}
                  dataKey="amount"
                  nameKey="category"
                  innerRadius={60}
                />
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
