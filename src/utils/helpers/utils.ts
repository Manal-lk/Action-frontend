import { realmConfig } from "@/config/realm-config";

window.realmConfig = realmConfig;

declare global {
  interface Window {
    realmConfig?: {
      tenants: {
        [key: string]: {
          realm: string;
        };
      };
    };
  }
}

export const getTenantFromPath = (): string | null => {
  const path = window.location.pathname;
  const tenant = path.split("/")[1];
  return tenant?.toLowerCase() ?? null;
};

export const resolveRealmByPath = (): string => {
  const tenant = getTenantFromPath();
  // Use "public" realm as default if no tenant is found in the path
  const defaultRealm =
    window?.realmConfig?.tenants["public"]?.realm || "action-plan-public";
  return tenant
    ? window?.realmConfig?.tenants[tenant]?.realm || defaultRealm
    : defaultRealm;
};
