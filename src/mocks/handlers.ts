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

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return HttpResponse.json({
      data: transactions.slice(start, end),
      meta: { total: transactions.length },
    });
  }),
  http.get("/api/cards", () => HttpResponse.json(cards)),
  http.get("/api/invoices", () => HttpResponse.json(invoices)),
  http.get("/api/insights", () => HttpResponse.json(insights)),
  http.get("/api/dashboard/summary", () => HttpResponse.json(summary)),
];
