import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

interface TodoInputProps {
  onAddTodo: (text: string) => void;
}

export default function TodoInput({ onAddTodo }: TodoInputProps) {
  const { darkMode } = useTheme();
  const [text, setText] = useState<string>("");

  const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && text.trim()) {
      onAddTodo(text);
      setText("");
    }
  };

  return (
    <div className="relative flex items-center">
      <div className="absolute left-5 w-6 h-6 border border-gray-300 rounded-full" />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleSubmit}
        placeholder="Create a new todo..."
        className={`w-full py-4 pl-14 pr-6 rounded-md shadow-lg text-lg focus:outline-none ${
          darkMode
            ? "bg-gray-800 text-gray-200 placeholder-gray-500"
            : "bg-white text-gray-700 placeholder-gray-400"
        }`}
      />
    </div>
  );
}
