import { useState } from "react";

interface Props {
  onSubmit: (data: any) => void;
}

export default function CategoryForm({
  onSubmit,
}: Props) {
  const [name, setName] =
    useState("");

  const [color, setColor] =
    useState("#6366f1");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit({
      name,
      color,
    });

    setName("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-xl p-6"
    >
      <h2 className="text-xl font-bold mb-4">
        Add Category
      </h2>

      <input
        className="w-full border p-3 rounded mb-3"
        placeholder="Category Name"
        value={name}
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
      />

      <input
        type="color"
        className="w-full h-12 rounded mb-4"
        value={color}
        onChange={(e) =>
          setColor(
            e.target.value
          )
        }
      />

      <button
        type="submit"
        className="bg-black text-white px-5 py-3 rounded-lg"
      >
        Save Category
      </button>
    </form>
  );
}