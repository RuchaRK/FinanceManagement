export type Transaction = {
  id: number;
  name: string;
  expenseType: string;
  amount: number;
  status: "pending" | "completed" | "failed";
  date: string;
};

export type TransactionsResponse = {
  data: Transaction[];
  meta: { total: number };
};

export type Card = {
  id: number;
  lastFourDigits: string;
  name: string;
  startDate: string;
  endDate: string;
  status: "active" | "frozen";
};

export type Invoice = {
  id: string;
  customerName: string;
  itemName: string[];
  itemsQuantity: number;
  discount: number;
  gst: number;
  totalAmount: number;
  status: "waiting" | "paid" | "late";
  dueDate: string;
};

export type Insight = {
  id: number;
  expenseName: string;
  amount: number;
  percent: number;
};

export type DashboardSummary = {
  totalIncome: number;
  totalExpense: number;
  totalSavings: number;
  pendingPayment: number;
  previous: {
    totalIncome: number;
    totalExpense: number;
    totalSavings: number;
    pendingPayment: number;
  };
};
