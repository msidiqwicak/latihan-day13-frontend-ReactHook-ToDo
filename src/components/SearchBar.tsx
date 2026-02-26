import { useState } from "react";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  darkMode: boolean;
}

export default function SearchBar({
  searchQuery,
  onSearchChange,
  darkMode,
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative flex items-center">
      <div className="absolute left-5 text-gray-400 pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Search todos..."
        aria-label="Search todos"
        className={`w-full py-3 pl-14 pr-10 rounded-md shadow-lg text-base focus:outline-none transition-colors ${
          darkMode
            ? "bg-gray-800 text-gray-200 placeholder-gray-500"
            : "bg-white text-gray-700 placeholder-gray-400"
        } ${isFocused ? "ring-2 ring-blue-400" : ""}`}
      />

      {searchQuery && (
        <button
          onClick={() => onSearchChange("")}
          className="absolute right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
