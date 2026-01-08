export type Todo ={
  id: number;
  title: string | number;
  completed: boolean;
}
interface TodosListProps {
  todos: Todo[];
  onDelete: (id: number) => void;
  onToggleComplete?: (id: number) => void;
}

const STORAGE_KEY = 'todos';

function TodoList(props: TodosListProps) {
  const handleToggleComplete = (id: number) => {
    const updatedTodos = props.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos));
    props.onToggleComplete?.(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-6">

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center tracking-tight">
          📝 My Todos
        </h1>

        {/* Todo List */}
        <ul className="space-y-3">
          {props.todos.map((todo) => (
            <li
              key={todo.id}
              className="group flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-200"
            >
              {/* Left Side */}
              <span
                className={`cursor-pointer select-none text-sm font-medium transition ${
                  todo.completed
                    ? "line-through text-green-600"
                    : "text-gray-700 group-hover:text-gray-900"
                }`}
                onClick={() => handleToggleComplete(todo.id)}
              >
                {todo.title}
              </span>

              {/* Right Side */}
              <div className="flex items-center gap-3">
                {/* <span className="text-lg">
                  {todo.completed ? "✅" : "⏳"}
                </span> */}
                <span
  className="text-lg cursor-pointer select-none"
  onClick={() => handleToggleComplete(todo.id)}
>
  {todo.completed ? "✅" : "⏳"}
</span>
                <button
                  onClick={() => props.onDelete(todo.id)}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-red-500 text-white hover:bg-red-600 active:scale-95 transition-all duration-150 shadow-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default TodoList;
