import TodoItem from "./TodoItem";
import "./TodoList.css";

export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div className="todo-list">
      {todos.length > 0 ? (
        todos.map((t) => (
          <TodoItem
            key={t.id}
            todo={t}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))
      ) : (
        <p style={{ textAlign: "center", color: "#777" }}>
          No tasks found
        </p>
      )}
    </div>
  );
}
