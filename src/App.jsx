import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { FILTERS, filterTodos } from "./utils/filters";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState(FILTERS.ALL);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const filteredTodos = filterTodos(todos, filter);

  return (
    <div className="container">
      <h1 className="title">Todo Dashboard</h1>

      <div className="filters">
        <button
          className={filter === FILTERS.ALL ? "active" : ""}
          onClick={() => setFilter(FILTERS.ALL)}
        >
          All
        </button>
        <button
          className={filter === FILTERS.COMPLETED ? "active" : ""}
          onClick={() => setFilter(FILTERS.COMPLETED)}
        >
          Completed
        </button>
        <button
          className={filter === FILTERS.PENDING ? "active" : ""}
          onClick={() => setFilter(FILTERS.PENDING)}
        >
          Pending
        </button>
      </div>

      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}
