function TodoItem({ todo }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span className="status">{todo.completed ? '✓' : '○'}</span>
      <span>{todo.title}</span>
    </li>
  );
}

export default TodoItem;
