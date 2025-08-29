import axios from "axios";
import "./App.css";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Todo, Post } from "./types";
import {
  createPostQueryOptions,
  createTodoQueryOptions,
} from "./queryOptions/createQueries";
import { useState } from "react";

function App() {
  /*   const {
    data: todos,
    isPending: isPendingTodo,
    error: errorTodo,
    isSuccess: successTodo,
  } = useQuery(createTodoQueryOptions());

  const {
    data: posts,
    isPending: isPendinPost,
    isFetching: isFetchingPost,
    error: errorPost,
    isSuccess: successPost,
    refetch: refetchPost,
  } = useQuery(createPostQueryOptions());
 */

  const queryClient = useQueryClient();
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const getTodos = async (): Promise<Todo[]> => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/todos/?_limit=5"
    );
    return response.data;
  };

  const addTodos = async (newTodo: { title: string }) => {
    return await axios.post("https://jsonplaceholder.typicode.com/todos/", {
      ...newTodo,
      userId: 1,
      completed: false,
    });
  };

  const { data, isPending, isSuccess, isError } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const mutateTodo = useMutation({
    mutationFn: addTodos,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleAdd = () => {
    if (!title) return;

    mutateTodo.mutate({ title });
    setTitle("");
  };

  /* 
  const deleteTodo = useMutation({
    mutationFn: ({ id }: { id: number }) =>
      axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });

  const handlerDelete = () => {
    const numericId = Number(id);

    if (!numericId) return;

    deleteTodo.mutate({ id: numericId });
    setId("");
  }; */

  return (
    <div style={{ padding: "1rem" }}>
      {/*   <div>
        <h1>{successTodo ? "Good" : "BAD"}</h1>
        <ul>
          {successTodo &&
            todos.map((todo: Todo) => <li key={todo.id}>{todo.title}</li>)}
        </ul>

        {errorTodo && <p>{errorTodo.message}</p>}
      </div>
      <div>
        <button
          onClick={() => refetchPost()}
          style={{
            backgroundColor: isPendinPost ? "red" : "green",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Refetch data
        </button>

        <h1>{successPost ? "Good" : "BAD"}</h1>
        <ul>
          {successPost &&
            posts.map((post: Post) => <li key={post.id}>{post.title}</li>)}
        </ul>

        {errorPost && <p>{errorPost.message}</p>}
      </div> */}
      {/*   <h2>Delete todo</h2>
      <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter Id"
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handlerDelete} disabled={deleteTodo.isPending}>
        {deleteTodo.isPending ? "Pending..." : "Delete todo"}
      </button>

      {deleteTodo.isSuccess && <p>Deleted!</p>}
      {deleteTodo.isError && <p>{deleteTodo.error.message}</p>} */}
      <h2>Add todo</h2>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handleAdd} disabled={isPending}>
        {mutateTodo.isPending ? "Pending..." : "Add Todo"}
      </button>
      {mutateTodo.isSuccess && <p>Added!</p>}
      {mutateTodo.isError && <p>Error!</p>}
      {isPending ? (
        <p>Cargando...</p>
      ) : (
        <ul>
          {data?.map((todo: Todo) => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
