import type { DashboardSummary } from "@/types/finance";
import "./Dashboard.css";
import { useQuery } from "@tanstack/react-query";
import { SpendingChart } from "@/components/SpendingChart";
import { CategoryChart } from "@/components/CategoryChart";
import { RecentTransactions } from "@/components/RecentTransactions";

const Card = ({
  title,
  amount,
  previous,
  upIsGood,
}: {
  title: string;
  amount: number;
  previous: number;
  upIsGood: boolean;
}) => {
  const change = amount - previous;
  return (
    <h4 style={{ color: change > 0 === upIsGood ? "green" : "red" }}>
      {title} {amount} ({change > 0 ? "+" : ""} {change})
    </h4>
  );
};

export const Dashboard = () => {
  const { data, error, isError, isPending } = useQuery({
    queryKey: ["summary"],
    queryFn: async (): Promise<DashboardSummary> => {
      const response = await fetch("/api/dashboard/summary");
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json();
    },
  });

  if (isPending) {
    return <h2>Data is still loading</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }
  return (
    <div>
      <div className="cardsInfo">
        <Card
          title="Total Income"
          amount={data.totalIncome}
          previous={data.previous.totalIncome}
          upIsGood={true}
        />

        <Card
          title="Total Expense"
          amount={data.totalExpense}
          previous={data.previous.totalExpense}
          upIsGood={false}
        />

        <Card
          title="Total Savings"
          amount={data.totalSavings}
          previous={data.previous.totalSavings}
          upIsGood={true}
        />
        <Card
          title="Pending Payment"
          amount={data.pendingPayment}
          previous={data.previous.pendingPayment}
          upIsGood={false}
        />
      </div>

      <div className="chartsInfo">
        <SpendingChart />
        <CategoryChart />
      </div>
      <div>
        <RecentTransactions />
      </div>
    </div>
  );
};
