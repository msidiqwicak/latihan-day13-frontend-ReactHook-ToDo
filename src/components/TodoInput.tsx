

import { useState } from "react";

interface TodoInputProps {
  onAddTodo: (text: string) => void;
  darkMode: boolean;
}

export default function TodoInput({
  onAddTodo,
  darkMode,
}: TodoInputProps) {
  const [text, setText] = useState<string>("");

  const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && text.trim()) {
      onAddTodo(text);
      setText("");
    }
  };

  return (
    <div className="relative flex items-center  cursor-pointer">
      <div className="absolute left-5 w-6 h-6 border border-gray-300 rounded-full"></div>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleSubmit}
        placeholder="Currently typing..."
        className={`w-full py-4 pl-14 pr-6 rounded-md shadow-lg text-lg focus:outline-none  cursor-pointer ${
          darkMode
            ? "bg-gray-800 text-gray-200"
            : "bg-white text-gray-700"
        }`}
      />
    </div>
  );
}