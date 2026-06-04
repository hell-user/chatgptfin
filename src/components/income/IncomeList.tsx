interface Props {
  incomes: any[];
  onDelete: (
    id: string
  ) => void;
}

export default function IncomeList({
  incomes,
  onDelete,
}: Props) {
  return (
    <div className="border rounded-xl p-6">

      <h2 className="text-xl font-bold mb-4">
        Income History
      </h2>

      {incomes.map(
        (income) => (
          <div
            key={income.id}
            className="border-b py-3 flex justify-between"
          >
            <div>

              <p className="font-medium">
                {
                  income.source
                }
              </p>

              <p className="text-sm opacity-70">
                {income.date}
              </p>

            </div>

            <div className="flex gap-4 items-center">

              <span>
                ₹
                {
                  income.amount
                }
              </span>

              <button
                onClick={() =>
                  onDelete(
                    income.id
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