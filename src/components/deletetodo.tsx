type DeleteTodoProps = {
  todoId: number;
  onDelete: (id: number) => void;
};

function DeleteTodo({ todoId, onDelete }: DeleteTodoProps) {
  return (
    <button
      onClick={() => onDelete(todoId)}
      title="Delete this todo"
      className="
        px-3 py-1.5 
        rounded-lg 
        text-xs font-semibold 
        bg-red-500 text-white 
        hover:bg-red-600 
        active:scale-95 
        transition-all duration-150
        shadow-sm hover:shadow-md
        flex items-center gap-1
      "
    >
      🗑 Delete
    </button>
  );
}

export default DeleteTodo;
