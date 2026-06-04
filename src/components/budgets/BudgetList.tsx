export default function BudgetList({
  budgets,
  onDelete,
}: any) {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="font-bold text-xl mb-4">
        Budgets
      </h2>

      {budgets.map(
        (budget: any) => (
          <div
            key={budget.id}
            className="flex justify-between border-b py-3"
          >
            <span>
              ₹
              {
                budget.budget_amount
              }
            </span>

            <button
              onClick={() =>
                onDelete(
                  budget.id
                )
              }
            >
              Delete
            </button>
          </div>
        )
      )}
    </div>
  );
}