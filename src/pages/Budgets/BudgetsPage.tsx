import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import BudgetForm from "../../components/budgets/BudgetForm";
import BudgetList from "../../components/budgets/BudgetList";

import {
  getBudgets,
  addBudget,
  deleteBudget,
} from "../../services/budget.service";

export default function BudgetsPage() {
  const [budgets, setBudgets] =
    useState<any[]>([]);

  const loadBudgets = async () => {
    const data =
      await getBudgets();

    setBudgets(data);
  };

  useEffect(() => {
    loadBudgets();
  }, []);

  const handleAdd = async (
    budget: any
  ) => {
    await addBudget(budget);
    loadBudgets();
  };

  const handleDelete = async (
    id: string
  ) => {
    await deleteBudget(id);
    loadBudgets();
  };

  return (
    <DashboardLayout>
      <div className="grid lg:grid-cols-2 gap-6">

        <BudgetForm
          onSubmit={handleAdd}
        />

        <BudgetList
          budgets={budgets}
          onDelete={handleDelete}
        />

      </div>
    </DashboardLayout>
  );
}