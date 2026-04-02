import React, { useEffect, useMemo, useRef, useState } from "react";
import keycloak from "utils/keycloakProvider";
import { security } from "services/internals/security";
import { AuthContext } from "../AuthContext";
import { type AuthContextProps, type User } from "../types";
import Loader from "components/ui/Loader";

const AuthKeycloakProvider: React.FC = function ({
  children,
}: React.PropsWithChildren) {
  const [isLoading, setLoading] = useState(true);
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<User>();
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    keycloak
      .init({
        onLoad: "check-sso",
        silentCheckSsoRedirectUri: `${location.origin}/silent-sso.html`,
      })
      .then((authenticated) => {
        setAuthenticated(keycloak.authenticated ?? false);
        if (authenticated) {
          const idClaims = keycloak.idTokenParsed;

          setUser({
            given_name: idClaims?.given_name,
            preferred_username: idClaims?.preferred_username,
            email: idClaims?.email,
            idpUserId: idClaims?.sub,
          });

          // After successful authentication, redirect to the intended page
          const redirectPath = sessionStorage.getItem("redirectAfterLogin");
          if (redirectPath && redirectPath !== "/login") {
            sessionStorage.removeItem("redirectAfterLogin");
            // Use setTimeout to ensure state is updated before redirect
            setTimeout(() => {
              window.location.href = redirectPath;
            }, 100);
          }
        }
      })
      .finally(() => {
        setLoading(false);
      });

    security.setAccessTokenFunction(async (): Promise<string> => {
      let token = "";
      try {
        await keycloak.updateToken();
        token = keycloak.token ?? "";
      } catch (error) {
        console.error("an error occurred trying to get token");
        await keycloak.login();
      }
      return token;
    });
  }, []);

  const authContextValue = useMemo<AuthContextProps>(
    () => ({
      loginWithRedirect: (options?: { redirectUri?: string }) => {
        return keycloak.login({
          redirectUri: options?.redirectUri || window.location.origin,
        });
      },
      isAuthenticated,
      user,
      isLoading,
      keycloak,
      logout: keycloak.logout,
    }),
    [isAuthenticated, keycloak],
  );
  const toRender = useMemo(() => {
    if (isLoading) {
      return <Loader isOpen={true} size="xl" />;
    } else {
      // Always render children (let ProtectedRoute handle authentication)
      return children;
    }
  }, [isLoading, children]);

  return (
    <AuthContext.Provider value={authContextValue}>
      {toRender}
    </AuthContext.Provider>
  );
};

export default AuthKeycloakProvider;
