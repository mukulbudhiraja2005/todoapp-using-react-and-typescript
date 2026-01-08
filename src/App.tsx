import Todolist from "./todolist";
import type { Todo } from "./todolist";
import { useState, useEffect } from "react";

const STORAGE_KEY = "todos";

const getInitialTodos = (): Todo[] => {
  const savedTodos = localStorage.getItem(STORAGE_KEY);
  if (savedTodos) {
    return JSON.parse(savedTodos);
  }
  return [
    { id: 1, title: "Learn React", completed: true },
    { id: 2, title: "learn typesript", completed: false },
    { id: 3, title: "Build Project", completed: false },
  ];
};

function App() {
  const [todos, setTodos] = useState<Todo[]>(getInitialTodos());
  const [newTodo, setNewTodo] = useState<string>("");

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggleComplete = (id: number) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-start pt-16 px-4">

      {/* Header */}
      <h1 className="text-4xl font-extrabold text-white mb-8 tracking-tight">
        🚀 My Todo App
      </h1>

      {/* Input Card */}
      <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-xl p-4 mb-6 flex gap-3">

        <input
          type="text"
          placeholder="✍️ Enter new todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 px-4 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"

        />

        <button
          className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition-all shadow-md"
        >
          Add
        </button>

      </div>

      {/* Todo List */}
      <Todolist
        todos={todos}
        onDelete={handleDeleteTodo}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  );
}

export default App;
