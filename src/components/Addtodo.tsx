import { useState, useEffect } from "react";
 
type AddTitleProps = {
  onAdd: (title: string) => void;
};

const INPUT_STORAGE_KEY = "todoInput";

function AddTodo({ onAdd }: AddTitleProps) {
  const [text, setNewText] = useState<string>("");

  // Load input from localStorage on mount
  useEffect(() => {
    const savedInput = localStorage.getItem(INPUT_STORAGE_KEY);
    if (savedInput) {
      setNewText(savedInput);
    }
  }, []);

  // Save input to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(INPUT_STORAGE_KEY, text);
  }, [text]);

  const handleAdd = () => {
    if (text.trim() === "") return;
    onAdd(text);
    setNewText("");
    localStorage.removeItem(INPUT_STORAGE_KEY);
  };

  return (
    <div className="w-full max-w-md mx-auto mb-6">
      <div className="flex gap-3 items-center bg-white/95 backdrop-blur p-3 rounded-2xl shadow-lg border">

        <input
          type="text"
          placeholder="✍️ Enter new todo..."
          value={text}
          onChange={(e) => setNewText(e.target.value)}
          className="flex-1 px-4 py-2 text-sm text-gray-800 placeholder-gray-400 bg-white rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"

        />

        <button
          onClick={handleAdd}
          className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition-all shadow-md"
        >
          Add
        </button>

      </div>
    </div>
  );
}

export default AddTodo;
