import DashboardHeader from "../components/DashboardHeader";
import StatCards from "../components/StatCards";
import BalanceOverview from "../components/BalanceOverview";
import RecentTransactions from "../components/RecentTransactions";
import MyCards from "../components/MyCards";
import QuickActions from "../components/QuickActions";

const Dashboard = () => {
  return (
    <main className="min-h-screen w-full bg-[#F7F9FC] p-5 md:p-7 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-7">
        <DashboardHeader />

        <StatCards />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <BalanceOverview />
          </div>

          <div className="xl:col-span-5">
            <RecentTransactions />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <MyCards />
          </div>

          <div className="xl:col-span-5">
            <QuickActions />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
