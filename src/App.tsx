import "./App.css";
import { useEffect } from "react";
import AppRouter from "./AppRouter";
import WebSocketProvider from "./providers/WebSockerProvider/WebSocketProvider";
import { security } from "services/internals/security.ts";
import GlobalConfig from "@/global-config.ts";

function App() {
  // Load Trello client.js script on app initialization
  useEffect(() => {
    if (GlobalConfig.trello.apiKey && !window.Trello) {
      const script = document.createElement("script");
      script.src = `https://trello.com/1/client.js?key=${GlobalConfig.trello.apiKey}`;
      script.async = true;
      document.body.appendChild(script);

      return () => {
        // Cleanup script on unmount (though App typically doesn't unmount)
        document.body.removeChild(script);
      };
    }
  }, []);

  return (
    <WebSocketProvider
      url={`${GlobalConfig.wsHost ?? window.location.origin}${GlobalConfig.api.BACKEND_WS_BASE_URL()}`}
      getAccessToken={async () =>
        (await security.getAccessTokenFunction()?.()) || ""
      }
    >
      <AppRouter />
    </WebSocketProvider>
  );
}

export default App;
