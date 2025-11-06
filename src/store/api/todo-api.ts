import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Todo } from "@/types/todo";

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com",
  }),
  tagTypes: ["Todo"],
  endpoints: (builder) => ({
    // GET /todos?_start=x&_limit=y
    getTodos: builder.query<Todo[], { start: number; limit: number }>({
      query: ({ start, limit }) => `/todos?_start=${start}&_limit=${limit}`,
      providesTags: ["Todo"],
    }),

    // POST /todos
    addTodo: builder.mutation<Todo, Partial<Todo>>({
      query: (body) => ({
        url: "/todos",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
});

export const { useGetTodosQuery, useAddTodoMutation } = todoApi;
