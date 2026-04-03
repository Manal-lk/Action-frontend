export const realmConfig = {
  tenants: {
    public: {
      realm:
          import.meta.env.VITE_AUTH_KEYCLOAK_REALM_PUBLIC || "action-plan-public",
    },
    xelops: {
      realm:
          import.meta.env.VITE_AUTH_KEYCLOAK_REALM_XELOPS || "action-plan-xelops",
    },
  },
};
