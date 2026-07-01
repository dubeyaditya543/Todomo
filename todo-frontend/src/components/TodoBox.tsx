import { TrashIcon } from "lucide-react";
import { useDeleteTodo, useUpdateTodo } from "../hooks/useTodos.ts";
import { useNavigate } from "react-router-dom";
import { useUtilStore } from "../store/useUtilStore.ts";

export const TodoBox = ({ todo }: { todo: Todo }) => {
  const { mutate: updateTodo, isPending } = useUpdateTodo();
  const {mutate: deleteTodo} = useDeleteTodo()

  const setCurrentTodo = useUtilStore((state) => state.setCurrentTodo)

  const navigate = useNavigate();

  const onCheck = async (data: boolean, id: string) => {
    const payload = {
      id,
      data: { checked: data },
    };
    try {
      updateTodo(payload, {
        onSuccess: () => {
          navigate("/todos");
        },
        onError: (err) => console.error(err),
      });
    } catch (error) {
      console.error(error);
    }
  };

  const onDelete = (id: string) => {
    try{
      setCurrentTodo(null)
      deleteTodo(id, {
        onError: (err) => console.error("could not delete todo", err),
      });

    }catch (err){
      console.error(err)
    }
  }

  return (
    <div
      className={
        "w-full flex justify-between items-center px-4 py-3.5 bg-[#1b1d24]/50 border border-slate-800/40 rounded-xl hover:bg-[#1b1d24] hover:border-slate-700/40 hover:shadow-md transition-all duration-200 cursor-pointer group animate-fade-in"
      }
      onClick={() => setCurrentTodo(todo)}
    >
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <div
          className="relative flex items-center justify-center shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            checked={todo.checked}
            onChange={() => onCheck(!todo.checked, todo.id)}
            type="checkbox"
            id={`todo-chk-${todo.id}`}
            className="peer sr-only"
          />
          <label
            htmlFor={`todo-chk-${todo.id}`}
            className={`
              w-5 h-5 rounded-full border-2 cursor-pointer transition-all duration-200 flex items-center justify-center select-none
              ${
                todo.checked
                  ? "border-slate-500 bg-slate-500 text-slate-100"
                  : todo.priority === "HIGH"
                    ? "border-rose-500 hover:bg-rose-500/10 text-rose-500"
                    : todo.priority === "MEDIUM"
                      ? "border-amber-500 hover:bg-amber-500/10 text-amber-500"
                      : "border-blue-500 hover:bg-blue-500/10 text-blue-500"
              }
            `}
          >
            {todo.checked && (
              <svg
                className="w-3 h-3 text-slate-100"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            )}
          </label>
        </div>

        <div className="flex flex-col gap-0.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p
              className={`text-[15px] capitalize font-medium tracking-wide transition-all truncate ${
                todo.checked ? "line-through text-slate-500" : "text-slate-200"
              }`}
            >
              {todo.title}
            </p>
          </div>

          {todo.dueDate && (
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#ff5b4f] font-medium">
              <span>
                {todo.dueDate}
                {todo.dueTime && `, ${todo.dueTime.toString().substring(0, 5)}`}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 items-center shrink-0 ml-4">
        <button
          className="cursor-pointer disabled:cursor-not-allowed text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 p-2 rounded-xl transition-all duration-200 md:opacity-0 group-hover:opacity-100 active:scale-95"
          disabled={isPending}
          onClick={(e) => {e.stopPropagation(); onDelete(todo.id)}}
        >
          <TrashIcon size={16} />
        </button>
      </div>
    </div>
  );
};

