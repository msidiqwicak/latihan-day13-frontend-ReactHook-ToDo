import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import SearchBar from "./components/SearchBar";
import { useTheme } from "./context/ThemeContext";
import { useTodos } from "./hooks/useTodos";
import bgLight from "./assets/bg-mountain.png";
import bgDark from "./assets/bg-mountain-dark.jpg";

function App() {
  const { darkMode } = useTheme();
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
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <div
        className="h-72 bg-cover bg-center transition-all duration-500"
        style={{
          backgroundImage: `url(${darkMode ? bgDark : bgLight})`,
        }}
      >
        <div className="max-w-xl mx-auto pt-16 px-6">
          <Header />
          <div className="mt-8">
            <TodoInput onAddTodo={addTodo} />
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto -mt-10 px-6">
        <div
          className={`rounded-md shadow-xl overflow-hidden transition-colors ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="px-6 pt-4">
            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          </div>

          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />

          <TodoFilters
            count={activeCount}
            filter={filter}
            setFilter={setFilter}
            onClear={clearCompleted}
          />
        </div>
      </div>

      <p className="text-center text-gray-500 mt-12 text-sm pb-8">
        Double-click a todo to edit it
      </p>
    </div>
  );
}

export default App;
