import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Todooitem = {
  text: string;
  completed: boolean;
  id: number;
};

type TodoListType = {
  list: Todooitem[];
  addtodo: (text: string) => void;
  removetodo: (id: number) => void;
  updatetodo: (id: number, text: string) => void;
  toggletodo: (id: number) => void;
};

export const Todostore = create<TodoListType>()(
  persist(
    (set) => ({
      list: [],

      addtodo: (text) =>
        set((state) => ({
          list: [
            ...state.list,
            { id: Date.now(), text, completed: false }
          ]
        })),

      removetodo: (id) =>
        set((state) => ({
          list: state.list.filter((item) => item.id !== id)
        })),

      updatetodo: (id, text) =>
        set((state) => ({
          list: state.list.map((item) =>
            item.id === id ? { ...item, text: text } : item
          )
        })),

      toggletodo: (id) =>
        set((state) => ({
          list: state.list.map((item) =>
            item.id === id
              ? { ...item, completed: !item.completed }
              : item
          )
        }))
    }),
    {
      name: "todo-storage",
    }
  )
);
