import { Suspense, useEffect } from "react";
import { BrowserRouter, Routes } from "react-router-dom";
import { AppContainer } from "./GlobalStyle";
import LoadingPage from "pages/LoadingPage";
import { appRoutes } from "routes/AppRoutes";
import { useGetAndCreateConnectedUserIfNotExistMutation } from "services/apis/user-details";

function AppRouter() {
  const [doCreateProjectHandOver] =
    useGetAndCreateConnectedUserIfNotExistMutation();

  useEffect(() => {
    doCreateProjectHandOver();
  }, []);
  return (
    <BrowserRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
    >
      <AppContainer>
        <Suspense fallback={<LoadingPage />}>
          <Routes>{appRoutes()}</Routes>
        </Suspense>
      </AppContainer>
    </BrowserRouter>
  );
}

export default AppRouter;
