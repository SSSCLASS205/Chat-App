import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = "http://localhost:4000/api/message";

const messageApi = createApi({
  reducerPath: "messageApi",
  baseQuery: fetchBaseQuery({ baseUrl, credentials: "include" }),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: () => "/getAllUsers",
      providesTags: ["Users"],
    }),
    getAllMessages: builder.query({
      query: (id) => `/${id}`,
    }),
    sendMessage: builder.mutation({
      query: ({ toId, payload }) => ({
        url: `/send/${toId}`,
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useLazyGetAllMessagesQuery,
  useSendMessageMutation,
} = messageApi;

export default messageApi;
