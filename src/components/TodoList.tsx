import { type Todo } from "../App";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  darkMode: boolean;
}

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  darkMode,
}: TodoListProps) {
  return (
    <div className="divide-y divide-gray-200  cursor-pointer">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="group flex items-center px-6 py-4"
        >
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-6 h-6 rounded-full border flex items-center justify-center  cursor-pointer ${
              todo.completed
                ? "bg-gradient-to-br from-blue-400 to-purple-500 border-none  cursor-pointer"
                : "border-gray-300"
            }`}
          >
            {todo.completed && "✔"}
          </button>

          <p
            className={`flex-1 ml-4 text-lg  cursor-pointer ${
              todo.completed
                ? "line-through text-gray-400"
                : darkMode
                ? "text-gray-300"
                : "text-gray-700"
            }`}
          >
            {todo.text}
          </p>

          <button
            onClick={() => onDelete(todo.id)}
            className="opacity-0 group-hover:opacity-100  cursor-pointer"
          >
            ✖
          </button>
        </div>
      ))}
    </div>
  );
}