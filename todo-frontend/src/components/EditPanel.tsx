import { useUtilStore } from "../store/useUtilStore.ts";
import {
  Sparkles,
  Calendar,
  Clock,
  AlertCircle,
  SaveIcon,
  X,
} from "lucide-react";
import { EditableDiv } from "./EditableDiv.tsx";
import { useShallow } from "zustand/react/shallow";
import { useUpdateTodo } from "../hooks/useTodos.ts";
import { useUpdateTodoStore } from "../store/useUpdateTodo.ts";
export const EditPanel = () => {
  const currentTodo = useUtilStore((state) => state.currentTodo);
  const { mutate: updateTodo } = useUpdateTodo();

  console.log(currentTodo)

  const {
    isTitleEditable,
    setIsTitleEditable,
    isDescriptionEditable,
    setIsDescriptionEditable,
  } = useUtilStore(
    useShallow((state) => ({
      isTitleEditable: state.isTitleEditable,
      setIsTitleEditable: state.setIsTitleEditable,
      isDescriptionEditable: state.isDescriptionEditable,
      setIsDescriptionEditable: state.setIsDescriptionEditable,
    })),
  );

  const { title, setTitle, description, setDescription } = useUpdateTodoStore(
    useShallow((state) => ({
      title: state.title,
      setTitle: state.setTitle,
      description: state.description,
      setDescription: state.setDescription,
    })),
  );

  const onUpdateTodo = async (id: string, data: UpdateTodo) => {
    const payload = { id, data };

    try {
      updateTodo(payload, {
        onError: (err) => console.error(err),
      });
    } catch (err) {
      console.error(err);
    }
  };

  const getPriorityStyles = (priority: "HIGH" | "MEDIUM" | "LOW") => {
    switch (priority) {
      case "HIGH":
        return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      case "MEDIUM":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      case "LOW":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border border-slate-500/20";
    }
  };

  if (!currentTodo) {
    return (
      <div className="flex-2 min-w-80 max-w-100 h-full bg-[#111217] border border-[#222631] rounded-xl flex items-center justify-center p-4">
        <div className="flex flex-col items-center justify-center text-center select-none">
          <Sparkles
            className="text-slate-600 mb-2.5"
            size={24}
            strokeWidth={1.5}
          />
          <p className="text-xs text-slate-500 font-medium tracking-wide">
            Select a task to view details
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-3/8 cursor-text capitalize min-w-80 max-w-100 h-full bg-[#111217] border border-[#222631] rounded-xl p-4 flex flex-col justify-between shadow-lg overflow-y-auto animate-fade-in">
      <div className="flex flex-col gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
            Task Detail
          </span>
          {!isTitleEditable ? (
            <h1
              onClick={() => setIsTitleEditable(true)}
              className="text-xl font-semibold text-slate-100 mt-1 leading-snug wrap-break-word"
            >
              {currentTodo.title}
            </h1>
          ) : (
            <EditableDiv
              func={setTitle}
              style={"text-xl"}
              text={currentTodo.title}
            />
          )}
        </div>

        {currentTodo.description ? (
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
              Description
            </span>
            {!isDescriptionEditable ? (
              <p
                onClick={() => setIsDescriptionEditable(true)}
                className="text-[13px] text-slate-400 bg-[#1b1d24]/50 border border-slate-800/60 p-2.5 rounded-lg leading-relaxed wrap-break-word whitespace-pre-wrap"
              >
                {currentTodo.description}
              </p>
            ) : (
              <EditableDiv
                func={setDescription}
                text={currentTodo.description}
              />
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
              Description
            </span>
            {isDescriptionEditable ? (
              <p
                onClick={() => setIsDescriptionEditable(true)}
                className="text-xs text-slate-500 italic bg-[#1b1d24]/30 border border-slate-800/30 p-2.5 rounded-lg"
              ></p>
            ) : (
              <EditableDiv func={setDescription} text={""} />
            )}
          </div>
        )}

        <div className="flex flex-col gap-3 pt-3 border-t border-slate-800/60">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium flex items-center gap-1.5">
              <AlertCircle size={14} className="text-slate-600" />
              Priority
            </span>
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${getPriorityStyles(currentTodo.priority)}`}
            >
              {currentTodo.priority}
            </span>
          </div>

          {currentTodo.dueDate && (
            <div className="flex items-center justify-between">
              <div className={"flex w-full justify-between items-center"}>
                <span className="text-slate-500 font-medium text-sm flex items-center gap-1.5">
                  <Calendar size={14} className="text-slate-600" />
                  Due Date
                </span>
                <span className="text-slate-300 text-sm block font-medium text-right">
                  {new Date(currentTodo.dueDate).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          )}

          {currentTodo.dueTime && (
            <div className="flex items-center justify-between">
              <div
                className={"flex items-center w-full h-full justify-between"}
              >
                <span className="text-slate-500 text-sm font-medium flex items-center gap-1.5">
                  <Calendar size={14} className="text-slate-600" />
                  Due Time
                </span>
                <span className="text-slate-300 text-sm block font-medium text-right">
                  {currentTodo.dueTime.toString().substring(0, 5)}
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-medium flex items-center gap-1.5">
              <Clock size={14} className="text-slate-600" />
              Created on
            </span>
            <span className="text-slate-400 text-sm font-medium">
              {new Date(currentTodo.createdAt).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
      {(title || description) && (
        <div className={"w-full flex gap-2 justify-center items-center"}>
          <button
            className={
              "bg-[#1b1d69]/50 px-4 py-4 rounded-full w-fit flex self-center hover:cursor-pointer duration-300 transition-all hover:bg-[#1b1d89]/50"
            }
            onClick={() =>
              onUpdateTodo(currentTodo?.id, {
                title: title && title,
                description: description && description,
              })
            }
          >
            <SaveIcon />
          </button>
          <button
            onClick={() => {
              setIsTitleEditable(false);
              setIsDescriptionEditable(false);
              setDescription(null);
              setTitle(null);
            }}
            className={
              "bg-red-500 px-3 py-3 rounded-full w-fit flex self-center hover:cursor-pointer duration-300 transition-all hover:bg-red-500/50"
            }
          >
            <X />
          </button>
        </div>
      )}
    </div>
  );
};
