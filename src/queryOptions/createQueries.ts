import { queryOptions } from "@tanstack/react-query";
import axios from "axios";

const getTodos = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/todos/"
  );
  return response.data;
};

const getPost = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts/"
  );
  return response.data;
};

export const createTodoQueryOptions = () => {
  return queryOptions({
    queryKey: ["todos"],
    queryFn: getTodos,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
};

export const createPostQueryOptions = () => {
  return queryOptions({
    queryKey: ["post"],
    queryFn: getPost,
    enabled: true,
    // staleTime: 1000 * 60 * 5,
    // refetchInterval: 10000,
    // refetchOnWindowFocus: true,
  });
};
