import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getDashboardStats,
} from "../../services/dashboard.service";

export default function Dashboard() {

  const [stats,
    setStats] =
    useState<any>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard =
    async () => {
      const data =
        await getDashboardStats();

      setStats(data);
    };

  if (!stats) {
    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="border rounded-xl p-6">
          <h2>Total Balance</h2>
          <p className="text-3xl font-bold">
            ₹
            {stats.totalBalance}
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h2>Total Income</h2>
          <p className="text-3xl font-bold">
            ₹
            {stats.totalIncome}
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h2>Total Expenses</h2>
          <p className="text-3xl font-bold">
            ₹
            {stats.totalExpenses}
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h2>Savings</h2>
          <p className="text-3xl font-bold">
            ₹
            {stats.totalSavings}
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h2>Online Spending</h2>
          <p className="text-3xl font-bold">
            ₹
            {stats.onlineSpending}
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h2>Offline Spending</h2>
          <p className="text-3xl font-bold">
            ₹
            {stats.offlineSpending}
          </p>
        </div>

      </div>

      <div className="border rounded-xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Recent Transactions
        </h2>

        {stats.recentTransactions.map(
          (
            transaction: any
          ) => (
            <div
              key={
                transaction.id
              }
              className="border-b py-3 flex justify-between"
            >
              <div>

                <p>
                  {
                    transaction.type
                  }
                </p>

                <p className="text-sm opacity-70">
                  ₹
                  {
                    transaction.amount
                  }
                </p>

              </div>

            </div>
          )
        )}

      </div>

    </DashboardLayout>
  );
}