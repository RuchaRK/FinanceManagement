import { useQuery } from "@tanstack/react-query";
import type { Transaction } from "@/types/finance";

export const Transactions = () => {
  const { data, isError, error, isPending } = useQuery({
    queryKey: ["transactions"],
    queryFn: async (): Promise<Transaction[]> => {
      const response = await fetch("/api/transactions");
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json();
    },
  });

  if (isPending) {
    return <h2> Loading ♻️♻️♻️ .....</h2>;
  }

  if (isError) {
    return <h2>{error.message} </h2>;
  }
  return (
    <>
      {data.map((trans) => (
        <ul key={trans.id}>
          <li>Name - {trans.name}</li>
          <li>Amount - {trans.amount}</li>
          <li>ExpenseType - {trans.expenseType}</li>
          <li>Status - {trans.status}</li>
        </ul>
      ))}
    </>
  );
};
