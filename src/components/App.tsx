
import Todolist from '../todolist';
import type { Todo } from '../todolist';
import { useState, useEffect } from 'react';
 import '../App.css'
import AddTodo from './Addtodo';

const STORAGE_KEY = 'todos';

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
  
  const[todos,setTodos]=useState<Todo[]>(getInitialTodos());

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
  const newTask: Todo = {
    id: Date.now(),
    title,
    completed: false,
  };

  setTodos([...todos, newTask]);
};

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggleComplete = (id: number) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <>
    <div>
      <AddTodo onAdd={addTodo}/>
    

  <Todolist todos={todos} onDelete={deleteTodo} onToggleComplete={handleToggleComplete} />

     
    </div>
      
    </>
  )
}

export default App
