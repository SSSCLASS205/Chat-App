import { configureStore } from "@reduxjs/toolkit";
import authApi from "./features/AuthSlice";
import messageApi from "./features/MessagesSlice";
import messageSlice from "./features/Messages"; 

const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [messageApi.reducerPath]: messageApi.reducer,
    messages: messageSlice, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(messageApi.middleware),
});

export default store;
