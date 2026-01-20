//src/app/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import { api } from "./baseUrl";
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
  middleware: (get) => get().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
