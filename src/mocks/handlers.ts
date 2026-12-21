import { http, HttpResponse } from "msw";
import cards from "./data/cards.json";
import insights from "./data/insights.json";
import invoices from "./data/invoices.json";
import summary from "./data/summary.json";
import transactions from "./data/transactions.json";

export const handlers = [
  http.get("/api/transactions", ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const pageSize = Number(url.searchParams.get("pageSize")) || 3;
    const searchData = url.searchParams.get("searchData") || "";
    const sortBy = url.searchParams.get("sortBy") || "amount";
    const sortDirection = url.searchParams.get("sortDirection") || "asc";

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    const searchedItems = transactions.filter((item) =>
      item.name.toLowerCase().includes(searchData.toLowerCase()),
    );

    const sortedItems = searchedItems.sort((a, b) => {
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
      meta: { total: searchedItems.length },
    });
  }),
  http.get("/api/cards", () => HttpResponse.json(cards)),
  http.get("/api/invoices", () => HttpResponse.json(invoices)),
  http.get("/api/insights", () => HttpResponse.json(insights)),
  http.get("/api/dashboard/summary", () => HttpResponse.json(summary)),
];
