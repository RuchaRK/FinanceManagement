import { Outlet, Link } from "react-router";

export const Layout = () => {
  return (
    <div>
      <nav>
        <Link to="/cards">Cards</Link>
        <Link to="/transfer">Transfer</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/invoices">Invoice</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/">Dashboard</Link>
      </nav>
      <div>
        <h3>Header</h3>
      </div>

      <Outlet />
    </div>
  );
};
