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
  const [id, setId] = useState("");
  
  const updateTodo = useMutation({
    mutationFn: ({id, title}: {id:number ,title: string }) =>
      axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        title,
        userId: 1,
        completed: false,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
      
    },
  });

  const handlerUpdate = () => {
    const numericId = Number(id);

    if(!numericId && !title) return

    updateTodo.mutate({id:numericId, title})
    setId('')
    setTitle('')

    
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

      <h2>Update todo</h2>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        style={{ marginRight: "0.5rem" }}
      />
        <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter Id"
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handlerUpdate} disabled={updateTodo.isPending}>
        {updateTodo.isPending ? "Pending..." : "Update Todo"}
      </button>

      {updateTodo.isSuccess && <p>Update!</p>}
      {updateTodo.isError && <p>{updateTodo.error.message}</p>}
    </div>
  );
}

export default App;
