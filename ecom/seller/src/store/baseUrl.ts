import { getDeviceId } from "@/utils/deviceId";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:3500/api",
  credentials: "include", // send httpOnly cookies automatically
});

const baseQueryWithReauth: typeof baseQuery = async (
  args,
  api,
  extraOptions
) => {
  let result = await baseQuery(args, api, extraOptions);

  // if access token expired
  if (result.error?.status === 401) {
    // try to refresh token
    const refreshResult = await baseQuery(
      {
        url: "/seller/refresh",
        method: "POST",
        body: { deviceId: getDeviceId() },
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      // backend already sets new httpOnly cookies
      // retry original request automatically
      result = await baseQuery(args, api, extraOptions);
    }
    // if refresh fails → result.error remains 401
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth, // ✅ use the reauth wrapper here
  tagTypes: ["Auth", "Product"],
  endpoints: () => ({}),
});
