// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// const baseQuery = fetchBaseQuery({
//   baseUrl: "http://localhost:3500/api/v1",
//   credentials: "include", // send httpOnly cookies automatically
// });

// const baseQueryWithReauth: typeof baseQuery = async (
//   args,
//   api,
//   extraOptions,
// ) => {
//   let result = await baseQuery(args, api, extraOptions);

//   // if access token expired
//   if (result.error?.status === 401) {
//     const errData = result.error.data as { code?: string };
//     if (
//       errData?.code === "TOKEN_EXPIRED" ||
//       errData?.code === "UNAUTHORIZED_TOKEN"
//     ) {
//       // try to refresh token
//       const refreshResult = await baseQuery(
//         {
//           url: "/seller/refresh",
//           method: "POST",
//         },
//         api,
//         extraOptions,
//       );

//       if (refreshResult.data) {
//         // retry original request automatically
//         result = await baseQuery(args, api, extraOptions);
//       }
//       // if refresh fails → result.error remains 401
//     }
//   }

//   return result;
// };

// export const api = createApi({
//   reducerPath: "api",
//   baseQuery: baseQueryWithReauth, //  use the reauth wrapper here
//   tagTypes: ["Auth", "Product"],
//   endpoints: () => ({}),
// });

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:3500/api/v1",
  credentials: "include",
});

const baseQueryWithReauth: typeof baseQuery = async (
  args,
  api,
  extraOptions,
) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const errData =
      typeof result.error.data === "object" && result.error.data !== null
        ? (result.error.data as { code?: string })
        : null;

    // ✅ Refresh ONLY for these two codes
    if (
      errData?.code === "TOKEN_EXPIRED" ||
      errData?.code === "UNAUTHORIZED_TOKEN"
    ) {
      const refreshResult = await baseQuery(
        {
          url: "/seller/refresh",
          method: "POST",
        },
        api,
        extraOptions,
      );

      if (refreshResult.data) {
        // 🔁 retry original request
        result = await baseQuery(args, api, extraOptions);
      }
    }
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth", "Product"],
  endpoints: () => ({}),
});
