import { useFetchAllTodos } from "../hooks/useTodos.ts";
import { TodoBox } from "../components/TodoBox.tsx";
import { Loader2 } from "lucide-react";

export default function AllTodos() {
  const { todos, isLoading } = useFetchAllTodos();

  if (isLoading) {
    return (
      <div className="bg-[#111217] border border-[#222631] w-full h-full rounded-xl flex items-center justify-center p-4">
        <Loader2 className="w-8 h-8 text-[#ff5b4f] animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#111217] border border-[#222631] w-full h-full rounded-xl p-4 flex flex-col shadow-lg">
      <div className="flex items-center justify-between pb-3 border-b border-[#222631] mb-4">
        <h1 className="text-lg font-semibold text-slate-100 tracking-tight">All Tasks</h1>
        {todos && todos.length > 0 && (
          <span className="text-xs font-semibold text-[#ff5b4f] bg-[#ff5b4f]/10 px-2 py-0.5 rounded-full">
            {todos.length} {todos.length === 1 ? "task" : "tasks"}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2.5">
        {todos && todos.length > 0 ? (
          todos.map((todo) => <TodoBox key={todo.id} todo={todo} />)
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-20 opacity-60">
            <span className="text-3xl mb-2">🎉</span>
            <p className="text-sm text-slate-400 font-medium">All caught up!</p>
            <p className="text-xs text-slate-500 mt-1">Enjoy your day or create a new task.</p>
          </div>
        )}
      </div>
    </div>
  );
}

