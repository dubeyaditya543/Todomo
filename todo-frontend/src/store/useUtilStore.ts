import { create } from "zustand";

type UtilStore = {
  isEditPanelOpen: boolean;
  setEditPanelState: () => void;
  currentTodo: Todo | null;
  setCurrentTodo: (todo: Todo | null) => void;
  isTitleEditable: boolean;
  setIsTitleEditable: (value: boolean) => void;
  isDescriptionEditable: boolean;
  setIsDescriptionEditable: (value: boolean) => void;
  authReady: boolean,
  setAuthReady: (value: boolean) => void,
};

export const useUtilStore = create<UtilStore>((set) => ({
  isEditPanelOpen: false,
  currentTodo: null,
  isTitleEditable: false,
  isDescriptionEditable: false,
  authReady: false,
  setEditPanelState: () => {
    set((state) => ({
      isEditPanelOpen: !state.isEditPanelOpen,
    }));
  },
  setCurrentTodo: (todo: Todo | null) => {
    set(() => ({
      currentTodo: todo ?? null,
    }));
  },
  setIsTitleEditable: (value: boolean) => {
    set(() => ({
      isTitleEditable: value,
    }));
  },
  setIsDescriptionEditable: (value: boolean) => {
    set(() => ({
      isDescriptionEditable: value,
    }));
  },
  setAuthReady: (value: boolean) => {
    set(() => ({
      authReady: value
    }))
  }
}));
