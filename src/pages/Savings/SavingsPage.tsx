import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import GoalForm from "../../components/savings/GoalForm";
import GoalList from "../../components/savings/GoalList";

import {
  getGoals,
  addGoal,
  deleteGoal,
} from "../../services/savings.service";

export default function SavingsPage() {
  const [goals, setGoals] =
    useState<any[]>([]);

  const loadGoals = async () => {
    const data =
      await getGoals();

    setGoals(data);
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleAdd = async (
    goal: any
  ) => {
    await addGoal(goal);
    loadGoals();
  };

  const handleDelete = async (
    id: string
  ) => {
    await deleteGoal(id);
    loadGoals();
  };

  return (
    <DashboardLayout>
      <div className="grid lg:grid-cols-2 gap-6">

        <GoalForm
          onSubmit={handleAdd}
        />

        <GoalList
          goals={goals}
          onDelete={handleDelete}
        />

      </div>
    </DashboardLayout>
  );
}