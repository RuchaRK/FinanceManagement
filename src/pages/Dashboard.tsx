import "./Dashboard.css";
import { SpendingChart } from "@/components/SpendingChart";
import { CategoryChart } from "@/components/CategoryChart";
import { RecentTransactions } from "@/components/RecentTransactions";
import { SummaryCards } from "@/components/SummaryCards";

export const Dashboard = () => {
  return (
    <div>
      <SummaryCards />
      <div className="chartsInfo">
        <SpendingChart />
        <CategoryChart />
      </div>
      <div>
        <RecentTransactions />
      </div>
    </div>
  );
};
