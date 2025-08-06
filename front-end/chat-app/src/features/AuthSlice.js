import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { io } from "socket.io-client";
const baseUrl = "http://localhost:4000/api/auth";
const socketServerUrl = "http://localhost:4000";

let socket = null;

const connect = (userId) => {
  socket = io(socketServerUrl, {
    withCredentials: true,
    query: {
      userId,
    },
  });
};

const disconnect = () => {
  if (socket) {
    socket.disconnect();
    console.log("Socket manually disconnected");
  }
};
const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl, credentials: "include" }),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    checkAuth: builder.query({
      query: () => "/check",
    }),
    signUp: builder.mutation({
      query: (credentials) => ({
        url: "/signup",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Users"],
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
      }),
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          connect(data.user.id);
        } catch (err) {
          console.error("Login failed, socket not connected", err);
        }
      },
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          await queryFulfilled;
          disconnect();
        } catch (err) {
          console.error("Login failed, socket not connected", err);
        }
      },
    }),
    updateProfile: builder.mutation({
      query: (payload) => ({
        url: "/updateProfile",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useCheckAuthQuery,
  useSignUpMutation,
  useLoginMutation,
  useLogoutMutation,
  useUpdateProfileMutation,
} = authApi;
export { socket };
export default authApi;
