import { useState } from "react";

interface Props {
  onSubmit: (data: any) => void;
}

export default function ExpenseForm({
  onSubmit,
}: Props) {
  const [amount, setAmount] =
    useState("");

  const [expenseType,
    setExpenseType] =
    useState("online");

  const [category,
    setCategory] =
    useState("");

  const [paymentMethod,
    setPaymentMethod] =
    useState("");

  const [merchantName,
    setMerchantName] =
    useState("");

  const [placeName,
    setPlaceName] =
    useState("");

  const [notes,
    setNotes] =
    useState("");

  const [expenseDate,
    setExpenseDate] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit({
      amount:
        Number(amount),

      expense_type:
        expenseType,

      category_id:
        category,

      payment_method:
        paymentMethod,

      merchant_name:
        merchantName,

      place_name:
        placeName,

      notes,

      expense_date:
        expenseDate,
    });

    setAmount("");
    setCategory("");
    setPaymentMethod("");
    setMerchantName("");
    setPlaceName("");
    setNotes("");
    setExpenseDate("");
  };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="border rounded-xl p-6"
    >
      <h2 className="text-xl font-bold mb-4">
        Add Expense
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

      <select
        className="w-full border p-3 rounded mb-3"
        value={
          expenseType
        }
        onChange={(e) =>
          setExpenseType(
            e.target.value
          )
        }
      >
        <option value="online">
          Online Transaction
        </option>

        <option value="offline">
          Offline Cash Expense
        </option>
      </select>

      <input
        className="w-full border p-3 rounded mb-3"
        placeholder="Category ID"
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      />

      {expenseType ===
        "online" && (
        <>
          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Payment Method"
            value={
              paymentMethod
            }
            onChange={(e) =>
              setPaymentMethod(
                e.target.value
              )
            }
          />

          <input
            className="w-full border p-3 rounded mb-3"
            placeholder="Merchant Name"
            value={
              merchantName
            }
            onChange={(e) =>
              setMerchantName(
                e.target.value
              )
            }
          />
        </>
      )}

      {expenseType ===
        "offline" && (
        <input
          className="w-full border p-3 rounded mb-3"
          placeholder="Place / Shop Name"
          value={placeName}
          onChange={(e) =>
            setPlaceName(
              e.target.value
            )
          }
        />
      )}

      <input
        type="date"
        className="w-full border p-3 rounded mb-3"
        value={
          expenseDate
        }
        onChange={(e) =>
          setExpenseDate(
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

      <button
        type="submit"
        className="bg-black text-white px-5 py-3 rounded-lg"
      >
        Save Expense
      </button>
    </form>
  );
}