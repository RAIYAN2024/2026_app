import { api } from "../baseURL";
export const authApi = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    sendSignupOtp: builder.mutation<
      ResponseSendSignupOtp,
      RequestSendSignupOtp
    >({
      query: (body) => ({
        url: "/seller/send-signup-otp",
        method: "POST",
        body,
      }),
    }),
    verifySignupOtp: builder.mutation<
      ResponseVerifySignupOtp,
      RequestVerifySignupOtp
    >({
      query: (body) => ({
        url: "/seller/verify-signup-otp",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    signup: builder.mutation<ResponseSignup, RequestSignup>({
      query: (body) => ({
        url: "/seller/signup",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    login: builder.mutation<ResponseLogin, RequestLogin>({
      query: (body) => ({
        url: "/seller/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    me: builder.query<any, void>({
      query: () => ({
        url: "/seller/me",
        method: "GET",
      }),
      providesTags: ["Auth"],
    }),
  }),
});

export const {
  useSendSignupOtpMutation,
  useVerifySignupOtpMutation,
  useSignupMutation,
  useLoginMutation,
  useMeQuery,
} = authApi;
