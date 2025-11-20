import "./TodoItem.css";

export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className="todo-item">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span
          className={`todo-text ${todo.completed ? "completed" : ""}`}
          style={{ marginLeft: "10px" }}
        >
          {todo.text}
        </span>
      </div>

      <span
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </span>
    </div>
  );
}
