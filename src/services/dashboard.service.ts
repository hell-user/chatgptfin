import { supabase } from "./supabase";

export interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
  totalSavings: number;
  onlineSpending: number;
  offlineSpending: number;
  recentTransactions: any[];
}

export const getDashboardStats =
  async (): Promise<DashboardStats> => {

    const { data: incomeData } =
      await supabase
        .from("income")
        .select("*");

    const { data: expenseData } =
      await supabase
        .from("expenses")
        .select("*");

    const totalIncome =
      incomeData?.reduce(
        (sum, item) =>
          sum + Number(item.amount),
        0
      ) || 0;

    const totalExpenses =
      expenseData?.reduce(
        (sum, item) =>
          sum + Number(item.amount),
        0
      ) || 0;

    const onlineSpending =
      expenseData
        ?.filter(
          (e) =>
            e.expense_type ===
            "online"
        )
        .reduce(
          (sum, item) =>
            sum +
            Number(item.amount),
          0
        ) || 0;

    const offlineSpending =
      expenseData
        ?.filter(
          (e) =>
            e.expense_type ===
            "offline"
        )
        .reduce(
          (sum, item) =>
            sum +
            Number(item.amount),
          0
        ) || 0;

    const recentIncome =
      (incomeData || []).map(
        (item) => ({
          ...item,
          type: "income",
        })
      );

    const recentExpenses =
      (expenseData || []).map(
        (item) => ({
          ...item,
          type: "expense",
        })
      );

    const recentTransactions =
      [
        ...recentIncome,
        ...recentExpenses,
      ]
        .sort(
          (
            a: any,
            b: any
          ) =>
            new Date(
              b.created_at
            ).getTime() -
            new Date(
              a.created_at
            ).getTime()
        )
        .slice(0, 10);

    return {
      totalIncome,
      totalExpenses,
      totalBalance:
        totalIncome -
        totalExpenses,
      totalSavings:
        totalIncome -
        totalExpenses,
      onlineSpending,
      offlineSpending,
      recentTransactions,
    };
  };