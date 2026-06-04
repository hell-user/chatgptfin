import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import ExpensePieChart from "../../components/analytics/ExpensePieChart";

import IncomeExpenseBarChart from "../../components/analytics/IncomeExpenseBarChart";

import OnlineOfflineChart from "../../components/analytics/OnlineOfflineChart";

import {
  getAnalyticsData,
} from "../../services/analytics.service";

export default function AnalyticsPage() {

  const [income,
    setIncome] =
    useState<any[]>([]);

  const [expenses,
    setExpenses] =
    useState<any[]>([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics =
    async () => {
      const data =
        await getAnalyticsData();

      setIncome(data.income);
      setExpenses(data.expenses);
    };

  const totalIncome =
    income.reduce(
      (a, b) =>
        a +
        Number(b.amount),
      0
    );

  const totalExpense =
    expenses.reduce(
      (a, b) =>
        a +
        Number(b.amount),
      0
    );

  const online =
    expenses
      .filter(
        (e) =>
          e.expense_type ===
          "online"
      )
      .reduce(
        (a, b) =>
          a +
          Number(b.amount),
        0
      );

  const offline =
    expenses
      .filter(
        (e) =>
          e.expense_type ===
          "offline"
      )
      .reduce(
        (a, b) =>
          a +
          Number(b.amount),
        0
      );

  return (
    <DashboardLayout>

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="border rounded-xl p-4">
          <h2 className="font-bold mb-4">
            Income vs Expense
          </h2>

          <IncomeExpenseBarChart
            data={[
              {
                name: "Income",
                value:
                  totalIncome,
              },
              {
                name: "Expense",
                value:
                  totalExpense,
              },
            ]}
          />
        </div>

        <div className="border rounded-xl p-4">
          <h2 className="font-bold mb-4">
            Online vs Offline
          </h2>

          <OnlineOfflineChart
            data={[
              {
                name: "Online",
                value: online,
              },
              {
                name: "Offline",
                value: offline,
              },
            ]}
          />
        </div>

      </div>

    </DashboardLayout>
  );
}