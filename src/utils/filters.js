export const FILTERS = {
  ALL: "ALL",
  COMPLETED: "COMPLETED",
  PENDING: "PENDING",
};

export function filterTodos(todos, filter) {
  switch (filter) {
    case FILTERS.COMPLETED:
      return todos.filter((t) => t.completed);
    case FILTERS.PENDING:
      return todos.filter((t) => !t.completed);
    default:
      return todos;
  }
}
