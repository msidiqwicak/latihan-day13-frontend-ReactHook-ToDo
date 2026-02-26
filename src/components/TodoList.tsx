import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import type { Todo } from "../types";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  const { darkMode } = useTheme();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = (id: number) => {
    if (editText.trim()) {
      onEdit(id, editText);
    }
    setEditingId(null);
    setEditText("");
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: number) => {
    if (e.key === "Enter") {
      saveEdit(id);
    } else if (e.key === "Escape") {
      cancelEditing();
    }
  };

  if (todos.length === 0) {
    return (
      <div className={`px-6 py-12 text-center ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
        <p className="text-lg">No todos found</p>
      </div>
    );
  }

  return (
    <div className={`divide-y ${darkMode ? "divide-gray-700" : "divide-gray-200"}`}>
      {todos.map((todo) => (
        <div key={todo.id} className="group flex items-center px-6 py-4 gap-4">
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center cursor-pointer ${
              todo.completed
                ? "bg-gradient-to-br from-blue-400 to-purple-500 border-none"
                : darkMode
                  ? "border-gray-600 hover:border-gray-400"
                  : "border-gray-300 hover:border-gray-400"
            }`}
            aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
          >
            {todo.completed && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {editingId === todo.id ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
              onBlur={() => saveEdit(todo.id)}
              autoFocus
              className={`flex-1 text-lg px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                darkMode
                  ? "bg-gray-700 text-gray-200"
                  : "bg-gray-100 text-gray-700"
              }`}
            />
          ) : (
            <p
              onDoubleClick={() => startEditing(todo)}
              className={`flex-1 text-lg cursor-pointer ${
                todo.completed
                  ? "line-through text-gray-400"
                  : darkMode
                    ? "text-gray-300"
                    : "text-gray-700"
              }`}
              title="Double-click to edit"
            >
              {todo.text}
            </p>
          )}

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {editingId !== todo.id && (
              <button
                onClick={() => startEditing(todo)}
                className={`cursor-pointer text-sm ${
                  darkMode ? "text-gray-400 hover:text-blue-400" : "text-gray-400 hover:text-blue-500"
                }`}
                aria-label="Edit todo"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
            )}
            <button
              onClick={() => onDelete(todo.id)}
              className={`cursor-pointer ${
                darkMode ? "text-gray-400 hover:text-red-400" : "text-gray-400 hover:text-red-500"
              }`}
              aria-label="Delete todo"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
