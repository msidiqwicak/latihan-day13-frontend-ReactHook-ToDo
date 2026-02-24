interface TodoFiltersProps {
  count: number;
  filter: "all" | "active" | "completed";
  setFilter: React.Dispatch<
    React.SetStateAction<"all" | "active" | "completed">
  >;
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
  return (
    <div className="flex justify-between items-center px-6 py-4 text-sm  cursor-pointer">
      <span>{count} items left</span>

      <div className="hidden md:flex space-x-4  cursor-pointer">
        {(["all", "active", "completed"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`capitalize font-bold ${
              filter === item ? "text-blue-500" : ""
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <button className=" cursor-pointer"onClick={onClear}>Clear Completed</button>
    </div>
  );
}