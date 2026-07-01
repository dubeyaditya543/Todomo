import { create } from "zustand";

type UpdateTodo = {
  title?: string | null;
  description?: string | null;
  priority?: "HIGH" | "MEDIUM" | "LOW";
  dueDate?: string | null;
  dueTime?: string | null;
  setTitle: (value: string) => void;
  setDescription: (value: string) => void;
  setPriority: (value: "HIGH" | "MEDIUM" | "LOW") => void;
  setDueDate: (value: string) => void;
  setDueTime: (value: string) => void;
};

export const useUpdateTodoStore = create<UpdateTodo>((set) => ({
  title: null,
  description: null,
  priority: "MEDIUM",
  dueDate: null,
  dueTime: null,
  setTitle: (value: string | null) => {
    set(() => ({
      title: value
    }))
  },
  setDescription: (value: string | null) => {
    set(() => ({
      description: value
    }))
  },
  setPriority: (value: "HIGH" | "MEDIUM" | "LOW") => {
    set(() => ({
      priority: value
    }))
  },
  setDueDate: (value: string | null) => {
    set(() => ({
      dueDate: value
    }))
  },
  setDueTime: (value: string | null) => {
    set(() => ({
      dueTime: value
    }))
  }
}))