import { Outlet, NavLink, useLocation } from "react-router";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { toggleSidebar } from "@/features/ui/uiSlice";
import "./Layout.css";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/transfer": "Transfer",
  "/cards": "Cards",
  "/invoices": "Invoices",
  "/insights": "Insights",
};

export const Layout = () => {
  const location = useLocation();
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);
  const dispatch = useAppDispatch();

  const title = pageTitles[location.pathname] ?? "Finance Dashboard";

  return (
    <div className="layout">
      {sidebarOpen && (
        <nav className="sidebar">
          <NavLink to="/cards">Cards</NavLink>
          <NavLink to="/transfer">Transfer</NavLink>
          <NavLink to="/insights">Insights</NavLink>
          <NavLink to="/invoices">Invoice</NavLink>
          <NavLink to="/transactions">Transactions</NavLink>
          <NavLink to="/">Dashboard</NavLink>
        </nav>
      )}
      <div className="main">
        <div className="header">
          <div className="leftHeader">
            <button
              type="button"
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
              onClick={() => dispatch(toggleSidebar())}
            >
              ☰
            </button>
            <h1>{title}</h1>
          </div>
          <div className="rightHeader">
            <input
              className="searchStyle"
              type="text"
              placeholder="Type your search here"
            />

            <p className="emptycircle"> 🔔</p>
          </div>
        </div>
        <h3></h3>
        <Outlet />
      </div>
    </div>
  );
};
