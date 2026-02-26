import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import { useTodos } from "./hooks/useTodos";
import bgLight from "./assets/bg-mountain.png";
import bgDark from "./assets/bg-mountain-dark.jpg";

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const {
    todos,
    filter,
    searchQuery,
    activeCount,
    setFilter,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  } = useTodos();

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      } min-h-screen transition-colors duration-300`}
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

      {/* SEARCH BAR */}
      <div className="max-w-xl mx-auto -mt-6 px-6 mb-4">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          darkMode={darkMode}
        />
      </div>

      {/* CARD */}
      <div className="max-w-xl mx-auto px-6">
        <div
          className={`${
            darkMode ? "bg-gray-800" : "bg-white"
          } rounded-md shadow-xl overflow-hidden transition-colors`}
        >
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            darkMode={darkMode}
          />

          <TodoFilters
            count={activeCount}
            filter={filter}
            setFilter={setFilter}
            onClear={clearCompleted}
            darkMode={darkMode}
          />
        </div>
      </div>

      <p className="text-center text-gray-500 mt-12 pb-8 text-sm">
        Double-click a todo to edit it
      </p>
    </div>
  );
}

export default App;
