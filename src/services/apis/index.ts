import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { security } from "services/internals/security";
import GlobalConfig from "@/global-config.ts";
import i18n from "@/i18n";

// API == Backend For Frontend
export const api = createApi({
  // fetchBaseQuery uses fetch; baseQuery could be changed if Axios is wanted
  baseQuery: fetchBaseQuery({
    baseUrl: `${window.location.origin}${GlobalConfig.api.BACKEND_BASE_URL}`,

    prepareHeaders: async (headers) => {
      const accessToken = await security.getAccessTokenFunction()?.();
      if (accessToken != null) {
        headers.set("authorization", `Bearer ${accessToken}`);
      }

      const currentLanguage =
        i18n.language || localStorage.getItem("i18nextLng") || "en";
      headers.set("accept-language", currentLanguage);

      return headers;
    },
  }),
  tagTypes: ["Boards", "Actions", "Columns", "Comments", "Attachments"],
  endpoints: () => ({}),
});
