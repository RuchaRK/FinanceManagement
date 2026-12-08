import { Outlet, Link } from "react-router";

export const Layout = () => {
  return (
    <div>
      <h2>This is the layout page</h2>
      <div>
        <Link to="/cards">Cards</Link>
        <Link to="/transfer">Transfer</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/invoices">Invoice</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/">Dashboard</Link>
      </div>
      <div>
        <h3>Header</h3>
      </div>

      <Outlet />
    </div>
  );
};
