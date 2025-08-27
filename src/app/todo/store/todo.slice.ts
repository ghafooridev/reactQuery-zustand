import { create, type StateCreator } from "zustand";
import { immer } from "zustand/middleware/immer";
import { createJSONStorage, persist } from "zustand/middleware";

type TodoState = {
  todos: Todo[];
  add: (todo: Todo) => void;
  remove: (id: string) => void;
  inCompleteCount: () => number;
};

const withImmer = <T extends object>(initializer: StateCreator<T, [["zustand/immer", never]]>) =>
  immer(initializer);

export const useTodoStore = create<TodoState>()(
  persist(
    withImmer((set, get) => ({
      todos: [],
      add: (todo) => set((state) => state.todos.push(todo)),
      remove: (id: string) =>
        set((state) => (state.todos = state.todos.filter((item: Todo) => item.id !== id))),
      inCompleteCount: () => get().todos.filter((item) => !item.completed).length,
    })),
    {
      name: "todo-storage",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ todos: state.todos }),
    },
  ),
);
