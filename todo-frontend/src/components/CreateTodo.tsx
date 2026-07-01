import { type SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAddTodo } from "../hooks/useTodos.ts";

export const CreateTodo = () => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TodoForm>();
  const navigate = useNavigate();
  const { mutate: addTodo } = useAddTodo();

  const onCreateTodoSubmit: SubmitHandler<TodoForm> = async (
    data: TodoForm,
  ) => {
    const payload = {
      title: data.title,
      description: data.description || null,
      taskPriority: data.taskPriority,
      dueDate: data.dueDate || null,
      dueTime: data.dueTime || null,
    };

    try {
      addTodo(payload, {
        onSuccess: () => {
          reset();
          navigate("/todos");
        },
      });
    } catch (error) {
      console.error(error);
    } finally {
      reset();
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 overflow-y-auto">
      <div className="w-full max-w-120 bg-[#111217] border border-[#222631] rounded-xl p-5 md:p-6 shadow-xl flex flex-col gap-4 animate-fade-in">
        <div className="pb-3 border-b border-[#222631]">
          <h1 className="text-lg font-semibold text-slate-100 tracking-tight">Create Task</h1>
        </div>

        <form onSubmit={handleSubmit(onCreateTodoSubmit)} className="flex flex-col gap-4">
          <div className="bg-[#1b1d24] border border-slate-800/80 rounded-xl p-3.5 flex flex-col gap-1 focus-within:border-slate-700/60 focus-within:ring-1 focus-within:ring-[#ff5b4f]/20 transition-all duration-150">
            <input
              type="text"
              placeholder="Task name"
              {...register("title", {
                required: {
                  value: true,
                  message: "Title is required",
                },
                maxLength: {
                  value: 100,
                  message: "Title can be at max 30 char(s) long",
                },
              })}
              className="w-full bg-transparent text-sm font-semibold text-slate-100 placeholder-slate-500 border-none outline-none p-0 focus:ring-0 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Description"
              {...register("description", {})}
              className="w-full mt-5 bg-transparent text-xs text-slate-300 placeholder-slate-500 border-none outline-none p-0 focus:ring-0 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1b1d24]/60 border border-slate-800/40 p-3 rounded-xl">
            <div className="flex gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Due Date</span>
                <input
                  className="px-2 py-1.5 rounded-lg bg-[#222631] text-[11px] text-slate-200 border border-slate-700/30 hover:border-slate-600 focus:outline-none transition-all cursor-pointer"
                  type="date"
                  {...register("dueDate")}
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Due Time</span>
                <input
                  className="px-2 py-1.5 rounded-lg bg-[#222631] text-[11px] text-slate-200 border border-slate-700/30 hover:border-slate-600 focus:outline-none transition-all cursor-pointer"
                  type="time"
                  {...register("dueTime", {
                    validate: (value, formValues) => {
                      return (!value || !!formValues.dueDate) || "Due time cannot be without due date"
                    }
                  })}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Priority</span>
              <select
                className="px-2 py-1.5 rounded-lg bg-[#222631] text-[11px] text-slate-200 border border-slate-700/30 hover:border-slate-600 focus:outline-none transition-all cursor-pointer min-w-21.25"
                defaultValue="MEDIUM"
                {...register("taskPriority")}
              >
                <option value="HIGH">🔴 High</option>
                <option value="MEDIUM">🟡 Medium</option>
                <option value="LOW">🔵 Low</option>
              </select>
            </div>
          </div>

          <button
            disabled={isSubmitting}
            className="w-full bg-[#ff5b4f] hover:bg-[#e44232] disabled:opacity-60 disabled:hover:bg-[#ff5b4f] disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#ff5b4f]/10 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-300 border-t-white rounded-full animate-spin"></div>
                <span>Creating task...</span>
              </>
            ) : (
              <span>Create Task</span>
            )}
          </button>
        </form>

        {hasErrors && (
          <div className="text-[11px] font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg animate-fade-in">
            {errors.title
              ? errors.title.message
              : errors.description
              ? errors.description.message
              : errors.taskPriority
              ? errors.taskPriority.message
              : errors.dueDate
              ? errors.dueDate.message
              : errors.dueTime
              ? errors.dueTime.message
              : ""}
          </div>
        )}
      </div>
    </div>
  );
};

