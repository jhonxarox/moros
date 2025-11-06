import { configureStore } from "@reduxjs/toolkit";
import { todoApi } from "@/store/api/todo-api";

export const store = configureStore({
  reducer: {
    [todoApi.reducerPath]: todoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoApi.middleware),
});

// Types for use with hooks later
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
