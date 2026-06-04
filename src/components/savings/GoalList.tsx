export default function GoalList({
  goals,
  onDelete,
}: any) {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="font-bold text-xl mb-4">
        Savings Goals
      </h2>

      {goals.map(
        (goal: any) => {
          const progress =
            (goal.current_amount /
              goal.target_amount) *
            100;

          return (
            <div
              key={goal.id}
              className="border-b py-4"
            >
              <p>
                {goal.goal_name}
              </p>

              <p>
                ₹
                {
                  goal.current_amount
                }
                /
                ₹
                {
                  goal.target_amount
                }
              </p>

              <div className="w-full h-3 bg-gray-200 rounded mt-2">
                <div
                  className="h-3 bg-green-500 rounded"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>

              <button
                onClick={() =>
                  onDelete(
                    goal.id
                  )
                }
                className="mt-2"
              >
                Delete
              </button>
            </div>
          );
        }
      )}
    </div>
  );
}