import { http, HttpResponse } from "msw";
import cards from "./data/cards.json";
import insights from "./data/insights.json";
import invoices from "./data/invoices.json";
import summary from "./data/summary.json";
import transactions from "./data/transactions.json";

export const handlers = [
  http.get("/api/transactions", () => HttpResponse.json(transactions)),
  http.get("/api/cards", () => HttpResponse.json(cards)),
  http.get("/api/invoices", () => HttpResponse.json(invoices)),
  http.get("/api/insights", () => HttpResponse.json(insights)),
  http.get("/api/dashboard/summary", () => HttpResponse.json(summary)),
];
