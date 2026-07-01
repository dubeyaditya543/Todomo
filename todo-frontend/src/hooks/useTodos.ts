import { authFetch } from "../lib/api.ts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUtilStore } from "../store/useUtilStore.ts";

export const useFetchAllTodos = () => {
  const {
    data: todos,
    isLoading,
    error,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const response = await authFetch("/todos");
      return await response.json() ?? [];
    },
  });

  return { todos, isLoading, error };
};

export const useFetchTodo = (todoId: string) => {
  const { data, isLoading, error } = useQuery<Todo>({
    queryKey: ["todo", todoId],
    queryFn: async () => {
      const response = await authFetch(`/todos/${todoId}`);
      return await response.json() ?? [];
    },
    refetchOnWindowFocus: false
  });

  return { data, isLoading, error };
};

export const useInfo = () => {
  const authReady = useUtilStore((state) => state.authReady)
  const {data, isLoading, error} = useQuery({
    queryKey: ["info"],
    queryFn: async () => {
      const response = await authFetch("/auth/me")
      if(!response.ok){
        throw new Error("Failed to fetch data")
      }
      return await response.json() ?? {}
    },
    enabled: authReady
  })
  return {data, isLoading, error}
}

export const useAddTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newTodo: TodoForm) => {
      const response = await authFetch("/todos/create-todo", {
        method: "POST",
        body: JSON.stringify(newTodo),
      });
      return await response.json();
    },

    onMutate: async (newTodo: TodoForm) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previous = queryClient.getQueryData<Todo[]>(["todos"]);

      queryClient.setQueryData(["todos"], (old: Todo[]) => [
        ...old,
        { ...newTodo, id: crypto.randomUUID(), isOptimistic: true },
      ]);

      return { previous };
    },

    onSuccess: (serverResponse) => {
      queryClient.setQueryData(["todos"], (old: Todo[]) =>
        old.map((todo) => (todo.isOptimistic ? serverResponse : todo)),
      );
    },

    onError: (err, _, context) => {
      queryClient.setQueryData(["todos"], context?.previous);
      console.error(err);
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateTodo;
    }): Promise<Todo> => {
      const response = await authFetch(`/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
      return await response.json();
    },

    onMutate: async (updatedTodo) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      await queryClient.cancelQueries({ queryKey: ["todos", updatedTodo.id] });
      const previousTodo = queryClient.getQueryData<Todo>([
        "todos",
        updatedTodo.id,
      ]);
      const previousList = queryClient.getQueryData<Todo[]>(["todos"]);

      queryClient.setQueryData(["todos"], (old: Todo[]) =>
        old.map((todo) =>
          todo.id === updatedTodo.id ? { ...todo, ...updatedTodo.data } : todo,
        ),
      );

      queryClient.setQueryData(["todos", updatedTodo.id], (old: Todo) => ({
        ...old,
        ...updatedTodo.data,
      }));

      return { previousList, previousTodo };
    },

    onSuccess: (serverResponse: Todo) => {
      queryClient.setQueryData(["todos", serverResponse?.id], serverResponse);
      queryClient.setQueryData(["todos"], (old: Todo[]) =>
        old.map((todo) =>
          todo.id === serverResponse.id ? serverResponse : todo,
        ),
      );
    },

    onError: (err, variables, context) => {
      if (!context) return;
      if (context.previousList) {
        queryClient.setQueryData(["todos"], context.previousList);
      }
      if (context.previousTodo) {
        queryClient.setQueryData(
          ["todos", variables.id],
          context?.previousTodo,
        );
      }
      console.error(err);
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await authFetch(`/todos/${id}`, {
        method: "DELETE"
      })
    },

    onMutate: async (id: string) => {
      await queryClient.cancelQueries({queryKey: ["todos"]})
      const previous = queryClient.getQueryData(["todos"])

      queryClient.setQueryData(["todos"], (old: Todo[]) => old.filter(todo => todo.id !== id))

      return {previous}
    },

    onError: (err, _, context) => {
      if(!context) return;
      queryClient.setQueryData(["todos"], context.previous)
      console.error(err)
    }
  })
}