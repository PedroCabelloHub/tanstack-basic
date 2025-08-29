import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { Todo } from "./types";

const getTodos = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/todos?_limit=10"
  );
  console.log(response.data)
  return response.data;
};

const deleteTodo = async (id: number) => {
  return await axios.delete(
    `https://jsonplaceholder.typicode.com/todos/${id}`
  );
};

const App = () => {
  const queryClient = useQueryClient();

  const { data: todos, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const mutateTodo = useMutation({
    mutationFn: deleteTodo,
    /*  onSuccess: () => {
            queryClient.invalidateQueries({queryKey:["todos"]})
        } */
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previoustodos = queryClient.getQueryData(["todos"]);
      queryClient.setQueryData(["todos"], (oldTodos: []) => {
        return oldTodos.filter((todo: Todo) => todo.id === id);
      });
      return { previoustodos };
    },
    onError: (err, id, context) => {
      if (context?.previoustodos) {
        queryClient.setQueryData(["todos"], context.previoustodos);
      }
    },
    onSettled() {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  if (isLoading) return <p>loading...</p>;
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-[400px]">
        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">
          ✅ Todos
        </h2>
        <ul className="space-y-3">
          {todos.map((todo: Todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center p-3 bg-gray-50 border rounded-lg hover:bg-gray-100 transition"
            >
              <span
                className={`${
                  todo.completed ? "line-through text-gray-400" : "text-gray-800"
                }`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => mutateTodo.mutate(todo.id)}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
      {mutateTodo.isSuccess && <p>Deleted!</p>}
      {mutateTodo.isError && <p>Error!</p>}
    </div>
  );
};

export default App;
