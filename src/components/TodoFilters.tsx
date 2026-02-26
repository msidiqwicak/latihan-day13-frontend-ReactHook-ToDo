import type { Filter } from "../types/todo";

interface TodoFiltersProps {
  count: number;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  onClear: () => void;
  darkMode: boolean;
}

export default function TodoFilters({
  count,
  filter,
  setFilter,
  onClear,
  darkMode,
}: TodoFiltersProps) {
  const filters: Filter[] = ["all", "active", "completed"];

  return (
    <div
      className={`flex justify-between items-center px-6 py-4 text-sm ${
        darkMode ? "text-gray-400" : "text-gray-500"
      }`}
    >
      <span>{count} items left</span>

      <div className="flex gap-4">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`capitalize font-bold transition-colors ${
              filter === item
                ? "text-blue-500"
                : darkMode
                  ? "hover:text-gray-200"
                  : "hover:text-gray-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <button
        onClick={onClear}
        className={`transition-colors ${
          darkMode ? "hover:text-gray-200" : "hover:text-gray-700"
        }`}
      >
        Clear Completed
      </button>
    </div>
  );
}
