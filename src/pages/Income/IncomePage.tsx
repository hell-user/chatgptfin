import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import IncomeForm from "../../components/income/IncomeForm";

import IncomeList from "../../components/income/IncomeList";

import {
  addIncome,
  deleteIncome,
  getIncome,
} from "../../services/income.service";

export default function IncomePage() {

  const [incomes,
    setIncomes] =
    useState<any[]>([]);

  const loadIncome =
    async () => {
      const data =
        await getIncome();

      setIncomes(data);
    };

  useEffect(() => {
    loadIncome();
  }, []);

  const handleAdd =
    async (
      income: any
    ) => {
      await addIncome(
        income
      );

      loadIncome();
    };

  const handleDelete =
    async (
      id: string
    ) => {
      await deleteIncome(
        id
      );

      loadIncome();
    };

  return (
    <DashboardLayout>

      <div className="grid lg:grid-cols-2 gap-6">

        <IncomeForm
          onSubmit={
            handleAdd
          }
        />

        <IncomeList
          incomes={
            incomes
          }
          onDelete={
            handleDelete
          }
        />

      </div>

    </DashboardLayout>
  );
}