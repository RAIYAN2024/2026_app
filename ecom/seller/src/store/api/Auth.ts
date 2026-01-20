import { getDeviceId } from "@/utils/deviceId";
import { api } from "../baseUrl";

export const authApi = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    me: build.query<MeResponse, void>({
      query: () => "/seller/me",
      transformResponse: (response: {
        data: MeResponse;
        success: boolean;
        message?: string;
        code?: string;
      }) => ({
        store: response.data.store,
        seller: response.data.seller,
        success: response.success,
        message: response.message,
        code: response.code,
      }),
      providesTags: ["Auth"],
    }),
    login: build.mutation<LoginResponse, LoginRequst>({
      query: (data) => ({
        url: "/seller/login",
        method: "POST",
        body: { ...data, deviceId: getDeviceId() },
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const { useMeQuery, useLoginMutation } = authApi;
