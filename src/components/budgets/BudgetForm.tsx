import { useState } from "react";

export default function BudgetForm({
  onSubmit,
}: any) {
  const [amount, setAmount] =
    useState("");

  const [month, setMonth] =
    useState("");

  const [year, setYear] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit({
      budget_amount:
        Number(amount),
      month:
        Number(month),
      year:
        Number(year),
    });

    setAmount("");
    setMonth("");
    setYear("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-xl p-6"
    >
      <h2 className="font-bold text-xl mb-4">
        Add Budget
      </h2>

      <input
        placeholder="Budget Amount"
        className="w-full border p-3 rounded mb-3"
        value={amount}
        onChange={(e) =>
          setAmount(
            e.target.value
          )
        }
      />

      <input
        placeholder="Month"
        className="w-full border p-3 rounded mb-3"
        value={month}
        onChange={(e) =>
          setMonth(
            e.target.value
          )
        }
      />

      <input
        placeholder="Year"
        className="w-full border p-3 rounded mb-3"
        value={year}
        onChange={(e) =>
          setYear(
            e.target.value
          )
        }
      />

      <button
        className="bg-black text-white px-5 py-3 rounded"
      >
        Save
      </button>
    </form>
  );
}