import { useState } from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import bgLight from "./assets/bg-mountain.png";
import bgDark from "./assets/bg-mountain-dark.jpg";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Complete online JavaScript course", completed: true },
    { id: 2, text: "Jog around the park 3x", completed: false },
    { id: 3, text: "10 minutes meditation", completed: false },
    { id: 4, text: "Read for 1 hour", completed: false },
    { id: 5, text: "Pick up groceries", completed: false },
    { id: 6, text: "Complete Todo App", completed: false },
  ]);

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      } min-h-screen transition-colors duration-300 `}
    >



      
      {/* HERO */}

      <div
        className="h-72 bg-cover bg-center transition-all duration-500"
        style={{
          backgroundImage: `url(${darkMode ? bgDark : bgLight})`,
        }}
      >
        <div className="max-w-xl mx-auto pt-16 px-6">
          <Header darkMode={darkMode} setDarkMode={setDarkMode} />

          <div className="mt-8">
            <TodoInput onAddTodo={addTodo} darkMode={darkMode} />
          </div>
        </div>
      </div>





      {/* CARD */}
      <div className="max-w-xl mx-auto -mt-10 px-6 ">
        <div
          className={`${
            darkMode ? "bg-gray-800" : "bg-white"
          } rounded-md shadow-xl overflow-hidden transition-colors`}
        >
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            darkMode={darkMode}
          />

          <TodoFilters
            count={todos.filter((t) => !t.completed).length}
            filter={filter}
            setFilter={setFilter}
            onClear={clearCompleted}
            darkMode={darkMode}
          />
        </div>
      </div>

      <p className="text-center text-gray-500 mt-12 text-sm">
        Drag and drop to reorder list
      </p>
    </div>
  );
}

export default App;
