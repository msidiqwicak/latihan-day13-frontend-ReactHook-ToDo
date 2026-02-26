import { useTheme } from "../context/ThemeContext";
import type { Filter } from "../types";

interface TodoFiltersProps {
  count: number;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  onClear: () => void;
}

export default function TodoFilters({ count, filter, setFilter, onClear }: TodoFiltersProps) {
  const { darkMode } = useTheme();

  const filterOptions: Filter[] = ["all", "active", "completed"];

  return (
    <div
      className={`flex justify-between items-center px-6 py-4 text-sm ${
        darkMode ? "text-gray-400" : "text-gray-500"
      }`}
    >
      <span>{count} items left</span>

      <div className="hidden md:flex gap-4">
        {filterOptions.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`capitalize font-bold cursor-pointer transition-colors ${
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
        className={`cursor-pointer transition-colors ${
          darkMode ? "hover:text-gray-200" : "hover:text-gray-700"
        }`}
        onClick={onClear}
      >
        Clear Completed
      </button>
    </div>
  );
}
