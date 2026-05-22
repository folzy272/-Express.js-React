import TodoList from './components/TodoList.jsx';

const todos = [
  { id: 1, title: 'Вивчити основи React', completed: true },
  { id: 2, title: 'Створити компоненти TodoList і TodoItem', completed: true },
  { id: 3, title: 'Передати задачі через props', completed: false },
  { id: 4, title: 'Завантажити проєкт у GitHub', completed: false },
];

function App() {
  return (
    <main className="app">
      <section className="card">
        <h1>Список задач</h1>
        <p className="subtitle">Простий Todo App на React + Vite</p>
        <TodoList todos={todos} />
      </section>
    </main>
  );
}

export default App;
