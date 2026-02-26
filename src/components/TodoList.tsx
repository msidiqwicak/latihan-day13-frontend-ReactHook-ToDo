import { useState } from "react";
import type { Todo } from "../types/todo";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
  darkMode: boolean;
}

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
  darkMode,
}: TodoListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (editingId !== null && editText.trim()) {
      onEdit(editingId, editText);
      setEditingId(null);
      setEditText("");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") cancelEdit();
  };

  if (todos.length === 0) {
    return (
      <div className={`px-6 py-12 text-center ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
        <p className="text-lg">No todos found</p>
        <p className="text-sm mt-1">Try a different search or add a new todo</p>
      </div>
    );
  }

  return (
    <div className={`divide-y ${darkMode ? "divide-gray-700" : "divide-gray-200"}`}>
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="group flex items-center px-6 py-4"
        >
          <button
            onClick={() => onToggle(todo.id)}
            aria-label={todo.completed ? "Mark as active" : "Mark as completed"}
            className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center transition-colors ${
              todo.completed
                ? "bg-gradient-to-br from-blue-400 to-purple-500 border-transparent text-white"
                : darkMode
                  ? "border-gray-600 hover:border-gray-400"
                  : "border-gray-300 hover:border-gray-400"
            }`}
          >
            {todo.completed && (
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          {editingId === todo.id ? (
            <div className="flex-1 ml-4 flex items-center gap-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleEditKeyDown}
                onBlur={saveEdit}
                autoFocus
                className={`flex-1 text-lg px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  darkMode
                    ? "bg-gray-700 text-gray-200"
                    : "bg-gray-100 text-gray-700"
                }`}
              />
            </div>
          ) : (
            <p
              onDoubleClick={() => startEditing(todo)}
              title="Double-click to edit"
              className={`flex-1 ml-4 text-lg cursor-pointer select-none ${
                todo.completed
                  ? "line-through text-gray-400"
                  : darkMode
                    ? "text-gray-300"
                    : "text-gray-700"
              }`}
            >
              {todo.text}
            </p>
          )}

          {editingId !== todo.id && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => startEditing(todo)}
                aria-label="Edit todo"
                className={`p-1 rounded transition-colors ${
                  darkMode ? "hover:bg-gray-700 text-gray-400" : "hover:bg-gray-100 text-gray-400"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                  <path d="m15 5 4 4" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                aria-label="Delete todo"
                className={`p-1 rounded transition-colors ${
                  darkMode ? "hover:bg-gray-700 text-gray-400" : "hover:bg-gray-100 text-gray-400"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
