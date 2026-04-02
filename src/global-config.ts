import { CONSECUTIVE_SLASH_PATTERN } from "utils/constants/globalConstants.ts";
import { resolveRealmByPath } from "utils/helpers/utils.ts";

interface KeycloakConfig {
  clientId: string;
  url: string;
  realm: string;
  scope?: string;
}

interface GlobalConfigType {
  wsHost?: string;
  api: {
    BACKEND_BASE_URL: string;
    BACKEND_WS_BASE_URL: () => string;
  };
  auth: {
    keycloak: KeycloakConfig;
  };
  trello: {
    apiKey: string;
  };
}

// auth config per environment
const url =
  window.keycloakConfig?.url ?? import.meta.env.VITE_AUTH_KEYCLOAK_URL;
const realm = resolveRealmByPath();
const clientId =
  window.keycloakConfig?.clientID ??
  import.meta.env.VITE_AUTH_KEYCLOAK_CLIENT_ID;

const GlobalConfig: GlobalConfigType = {
  wsHost: import.meta.env.VITE_BACKEND_WS_HOST,
  api: {
    BACKEND_BASE_URL: import.meta.env.VITE_BACKEND_BASE_URL ?? "",
    BACKEND_WS_BASE_URL: function () {
      return (import.meta.env.VITE_BACKEND_WS_BASE_URL ?? "").replace(
        CONSECUTIVE_SLASH_PATTERN,
        "/",
      );
    },
  },
  auth: {
    keycloak: {
      url,
      realm,
      clientId,
    },
  },
  trello: {
    apiKey: import.meta.env.VITE_TRELLO_API_KEY ?? "",
  },
};

export default GlobalConfig;
