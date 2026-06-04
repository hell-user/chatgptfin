interface Props {
  expenses: any[];

  onDelete: (
    id: string
  ) => void;
}

export default function ExpenseList({
  expenses,
  onDelete,
}: Props) {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="text-xl font-bold mb-4">
        Expense History
      </h2>

      {expenses.map(
        (expense) => (
          <div
            key={expense.id}
            className="border-b py-3 flex justify-between"
          >
            <div>

              <p className="font-medium">
                {expense.expense_type}
              </p>

              <p className="text-sm opacity-70">
                {
                  expense.expense_date
                }
              </p>

            </div>

            <div className="flex gap-4 items-center">

              <span>
                ₹
                {expense.amount}
              </span>

              <button
                onClick={() =>
                  onDelete(
                    expense.id
                  )
                }
              >
                Delete
              </button>

            </div>
          </div>
        )
      )}
    </div>
  );
}