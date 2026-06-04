import { useState } from "react";

interface Props {
  onSubmit: (data: any) => void;
}

export default function IncomeForm({
  onSubmit,
}: Props) {
  const [amount, setAmount] =
    useState("");

  const [source, setSource] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [date, setDate] =
    useState("");

  const [recurring,
    setRecurring] =
    useState(false);

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit({
      amount:
        Number(amount),
      source,
      notes,
      date,
      recurring,
    });

    setAmount("");
    setSource("");
    setNotes("");
    setDate("");
    setRecurring(false);
  };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="border rounded-xl p-6"
    >
      <h2 className="text-xl font-bold mb-4">
        Add Income
      </h2>

      <input
        className="w-full border p-3 rounded mb-3"
        placeholder="Amount"
        value={amount}
        onChange={(e) =>
          setAmount(
            e.target.value
          )
        }
      />

      <input
        className="w-full border p-3 rounded mb-3"
        placeholder="Source"
        value={source}
        onChange={(e) =>
          setSource(
            e.target.value
          )
        }
      />

      <input
        type="date"
        className="w-full border p-3 rounded mb-3"
        value={date}
        onChange={(e) =>
          setDate(
            e.target.value
          )
        }
      />

      <textarea
        className="w-full border p-3 rounded mb-3"
        placeholder="Notes"
        value={notes}
        onChange={(e) =>
          setNotes(
            e.target.value
          )
        }
      />

      <label className="flex gap-2 mb-4">

        <input
          type="checkbox"
          checked={
            recurring
          }
          onChange={(e) =>
            setRecurring(
              e.target.checked
            )
          }
        />

        Recurring Income

      </label>

      <button
        type="submit"
        className="bg-black text-white px-5 py-3 rounded-lg"
      >
        Save Income
      </button>
    </form>
  );
}