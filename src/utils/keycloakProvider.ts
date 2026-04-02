import Keycloak from "keycloak-js";
import GlobalConfig from "@/global-config.ts";

const keycloak = new Keycloak({
    url: GlobalConfig.auth.keycloak.url,
    realm: GlobalConfig.auth.keycloak.realm,
    clientId: GlobalConfig.auth.keycloak.clientId
});

export default keycloak;

