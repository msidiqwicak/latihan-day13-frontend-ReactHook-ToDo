
import { useState } from "react";

interface TodoInputProps {
  onAddTodo: (text: string) => void;
  darkMode: boolean;
}

export default function TodoInput({ onAddTodo, darkMode }: TodoInputProps) {
  const [text, setText] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (!text.trim()) {
        setError("Todo cannot be empty");
        return;
      }
      onAddTodo(text);
      setText("");
      setError("");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    if (error) setError("");
  };

  return (
    <div>
      <div className="relative flex items-center">
        <div className="absolute left-5 w-6 h-6 border border-gray-300 rounded-full" />
        <input
          type="text"
          value={text}
          onChange={handleChange}
          onKeyDown={handleSubmit}
          placeholder="Create a new todo..."
          aria-label="Create a new todo"
          className={`w-full py-4 pl-14 pr-6 rounded-md shadow-lg text-lg focus:outline-none transition-colors ${
            darkMode
              ? "bg-gray-800 text-gray-200 placeholder-gray-500"
              : "bg-white text-gray-700 placeholder-gray-400"
          } ${error ? "ring-2 ring-red-400" : ""}`}
        />
      </div>
      {error && (
        <p className="text-red-400 text-sm mt-1 pl-2">{error}</p>
      )}
    </div>
  );
}
