import { useState } from "react";

export default function GoalForm({
  onSubmit,
}: any) {
  const [goalName,
    setGoalName] =
    useState("");

  const [target,
    setTarget] =
    useState("");

  const [current,
    setCurrent] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit({
      goal_name:
        goalName,
      target_amount:
        Number(target),
      current_amount:
        Number(current),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-xl p-6"
    >
      <h2 className="font-bold text-xl mb-4">
        Add Goal
      </h2>

      <input
        placeholder="Goal Name"
        className="w-full border p-3 rounded mb-3"
        value={goalName}
        onChange={(e) =>
          setGoalName(
            e.target.value
          )
        }
      />

      <input
        placeholder="Target Amount"
        className="w-full border p-3 rounded mb-3"
        value={target}
        onChange={(e) =>
          setTarget(
            e.target.value
          )
        }
      />

      <input
        placeholder="Current Amount"
        className="w-full border p-3 rounded mb-3"
        value={current}
        onChange={(e) =>
          setCurrent(
            e.target.value
          )
        }
      />

      <button
        className="bg-black text-white px-5 py-3 rounded"
      >
        Save Goal
      </button>
    </form>
  );
}