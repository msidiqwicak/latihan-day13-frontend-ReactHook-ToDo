import { useTheme } from "../context/ThemeContext";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  const { darkMode } = useTheme();

  return (
    <div className="relative flex items-center">
      <svg
        className="absolute left-4 w-5 h-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search todos..."
        className={`w-full py-3 pl-12 pr-6 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
          darkMode
            ? "bg-gray-700 text-gray-200 placeholder-gray-500"
            : "bg-gray-50 text-gray-700 placeholder-gray-400"
        }`}
      />
    </div>
  );
}
