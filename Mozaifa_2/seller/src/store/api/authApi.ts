import { api } from "../baseUrl";
export const Auth = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    account: builder.query<
      {
        data: {
          seller: { ownerId: string };
          store: { storeName: { en: string; bn: string } };
        };
      },
      void
    >({
      query: () => "/seller/account",
    }),
    login: builder.mutation<LoginResponse, LoginPayload>({
      query: (payload) => ({
        url: "/seller/login",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useLoginMutation, useAccountQuery } = Auth;
