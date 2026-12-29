import { http, HttpResponse } from "msw";
import cards from "./data/cards.json";
import insights from "./data/insights.json";
import invoices from "./data/invoices.json";
import spending from "./data/spending.json";
import summary from "./data/summary.json";
import transactions from "./data/transactions.json";

let allTransactions = transactions;

export const handlers = [
  http.delete("/api/transactions", async ({ request }) => {
    const idsToDelete = (await request.json()) as number[];
    allTransactions = allTransactions.filter(
      (item) => !idsToDelete.includes(item.id),
    );

    return HttpResponse.json({
      message: "Selected items are deleted",
    });
  }),

  http.patch("/api/transactions", async ({ request }) => {
    const { ids, status } = (await request.json()) as {
      ids: number[];
      status: string;
    };
    allTransactions = allTransactions.map((item) =>
      ids.includes(item.id) ? { ...item, status } : item,
    );

    return HttpResponse.json({
      message: "Selected items are updated",
    });
  }),

  http.get("/api/transactions", ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const pageSize = Number(url.searchParams.get("pageSize")) || 3;
    const searchData = url.searchParams.get("searchData") || "";
    const sortBy = url.searchParams.get("sortBy") || "amount";
    const sortDirection = url.searchParams.get("sortDirection") || "asc";
    const status = url.searchParams.get("status") || "";
    const category = url.searchParams.get("category") || "";
    const dateFrom = url.searchParams.get("dateFrom") || "";
    const dateTo = url.searchParams.get("dateTo") || "";

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    const searchedItems = allTransactions.filter((item) =>
      item.name.toLowerCase().includes(searchData.toLowerCase()),
    );

    const filteredItems = searchedItems.filter((item) => {
      if (status !== "" && item.status !== status) {
        return false;
      }
      if (category !== "" && item.expenseType !== category) {
        return false;
      }
      if (dateFrom !== "" && item.date < dateFrom) {
        return false;
      }
      if (dateTo !== "" && item.date > dateTo) {
        return false;
      }
      return true;
    });

    const sortedItems = filteredItems.sort((a, b) => {
      if (sortBy === "date") {
        if (sortDirection === "asc") {
          return a.date > b.date ? 1 : -1;
        }
        return a.date < b.date ? 1 : -1;
      }
      if (sortBy === "name") {
        if (sortDirection === "asc") {
          return a.name > b.name ? 1 : -1;
        }
        return a.name < b.name ? 1 : -1;
      } else {
        if (sortDirection === "asc") {
          return Number(a.amount) > Number(b.amount) ? 1 : -1;
        }
        return Number(a.amount) < Number(b.amount) ? 1 : -1;
      }
    });

    return HttpResponse.json({
      data: sortedItems.slice(start, end),
      meta: { total: filteredItems.length },
    });
  }),
  http.get("/api/cards", () => HttpResponse.json(cards)),
  http.get("/api/invoices", () => HttpResponse.json(invoices)),
  http.get("/api/insights", () => HttpResponse.json(insights)),
  http.get("/api/dashboard/summary", () => HttpResponse.json(summary)),
  http.get("/api/dashboard/categories", () => {
    const totals: Record<string, number> = {};
    for (const item of allTransactions) {
      totals[item.expenseType] =
        (totals[item.expenseType] || 0) + Number(item.amount);
    }
    return HttpResponse.json(
      Object.entries(totals).map(([category, amount]) => ({
        category,
        amount,
      })),
    );
  }),
  http.get("/api/dashboard/spending", ({ request }) => {
    const range = new URL(request.url).searchParams.get("range");
    const points =
      range === "30d"
        ? spending["30d"]
        : range === "90d"
          ? spending["90d"]
          : spending["7d"];
    return HttpResponse.json(points);
  }),
];
