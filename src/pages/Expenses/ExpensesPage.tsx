import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import ExpenseForm from "../../components/expenses/ExpenseForm";

import ExpenseList from "../../components/expenses/ExpenseList";

import {
  addExpense,
  deleteExpense,
  getExpenses,
} from "../../services/expense.service";

export default function ExpensesPage() {

  const [expenses,
    setExpenses] =
    useState<any[]>([]);

  const loadExpenses =
    async () => {
      const data =
        await getExpenses();

      setExpenses(data);
    };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleAdd =
    async (
      expense: any
    ) => {
      await addExpense(
        expense
      );

      loadExpenses();
    };

  const handleDelete =
    async (
      id: string
    ) => {
      await deleteExpense(
        id
      );

      loadExpenses();
    };

  return (
    <DashboardLayout>

      <div className="grid lg:grid-cols-2 gap-6">

        <ExpenseForm
          onSubmit={
            handleAdd
          }
        />

        <ExpenseList
          expenses={
            expenses
          }
          onDelete={
            handleDelete
          }
        />

      </div>

    </DashboardLayout>
  );
}