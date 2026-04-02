import type Keycloak from 'keycloak-js';
export interface User {
  name?: string;
  given_name?: string;
  nickname?: string;
  preferred_username?: string;
  email?: string;
  idpUserId?: string;
  [key: string]: any;
}

export interface RedirectLoginOptions {
  redirectUri?: string;
}

export interface AuthContextProps {
  isAuthenticated: boolean;
  isLoading: boolean;
  user?: User;
  loginWithRedirect: (options?: RedirectLoginOptions) => Promise<void>;
  logout?: () => void;
  authenticated?: boolean;
  keycloak?: Keycloak;
}
