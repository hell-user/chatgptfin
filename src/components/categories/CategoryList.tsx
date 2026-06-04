interface Props {
  categories: any[];

  onDelete: (
    id: string
  ) => void;
}

export default function CategoryList({
  categories,
  onDelete,
}: Props) {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="text-xl font-bold mb-4">
        Categories
      </h2>

      {categories.map(
        (category) => (
          <div
            key={category.id}
            className="border-b py-3 flex justify-between items-center"
          >
            <div className="flex items-center gap-3">

              <div
                className="w-4 h-4 rounded-full"
                style={{
                  background:
                    category.color,
                }}
              />

              <span>
                {category.name}
              </span>

            </div>

            <button
              onClick={() =>
                onDelete(
                  category.id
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