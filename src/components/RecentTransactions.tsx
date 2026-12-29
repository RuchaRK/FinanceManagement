import type { TransactionsResponse } from "@/types/finance";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export const RecentTransactions = () => {
  const { data, isError, error, isPending } = useQuery({
    queryKey: ["RecentTransactions"],
    queryFn: async (): Promise<TransactionsResponse> => {
      const response = await fetch(
        "/api/transactions?pageSize=5&sortBy=date&sortDirection=desc",
      );

      const result = response.json();

      if (!response.ok) {
        throw new Error("Request Failed");
      }
      return result;
    },
  });

  if (isPending) {
    return <h2>Data still loading</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <div>
      {data.data.length === 0 ? (
        <h2>No Data to show yet </h2>
      ) : (
        <div>
          <h2>Recent Transactions</h2>
          {data.data.map((item) => (
            <h4 key={item.id}>
              {item.name} - {item.date} - {item.amount}
            </h4>
          ))}
          <Link to="/transactions">View All</Link>
        </div>
      )}
    </div>
  );
};
