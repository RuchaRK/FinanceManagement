import { createBrowserRouter } from "react-router";
import { Hello } from "./pages/Hello";
import { Dashboard } from "./pages/Dashboard";
import { Transactions } from "./pages/Transactions";
import { Login } from "./pages/Login";
import { Transfer } from "./pages/Transfer";
import { Cards } from "./pages/Cards";
import { Invoices } from "./pages/Invoices";
import { Insights } from "./pages/Insights";
import { Layout } from "./pages/Layout";

export const route = createBrowserRouter([
  { path: "/hello", Component: Hello },
  { path: "/login", Component: Login },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "/transfer", Component: Transfer },
      { path: "/cards", Component: Cards },
      { path: "/invoices", Component: Invoices },
      { path: "/insights", Component: Insights },
      { path: "/transactions", Component: Transactions },
    ],
  },
]);
