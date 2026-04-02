import React, { type ReactNode } from 'react';
import AuthKeycloakProvider from './keycloak/AuthKeycloakProvider';

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = function ({ children }) {
  // could return other providers for other auth
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  return <AuthKeycloakProvider>{children}</AuthKeycloakProvider>;
};

export default AuthProvider;
