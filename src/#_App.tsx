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
  const [title, setTitle] = useState("");
  const mutation = useMutation({
    mutationFn: (newTodo: { title: string }) =>
      axios.post("https://jsonplaceholder.typicode.com/posts/", {
        ...newTodo,
        userId: 1,
        completed: false,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
      
    },
  });

  const handlerAdd = () => {
    if (title.trim()) {
      mutation.mutate({ title });
      setTitle("");
    }
  };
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

      <h2>Add todo</h2>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handlerAdd} disabled={mutation.isPending}>
        {mutation.isPending ? "Pending..." : "Add Todo"}
      </button>

      {mutation.isSuccess && <p>Added!</p>}
      {mutation.isError && <p>Error!</p>}
    </div>
  );
}

export default App;
