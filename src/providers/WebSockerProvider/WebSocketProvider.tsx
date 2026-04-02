import type {WebSocketContextType, WebSocketOptions, WebSocketProviderProps} from "./types";
import React, {useEffect, useMemo, useRef, useState} from "react";
import WebSocketContext from "./WebSocketContext";
import {Client, type IFrame} from "@stomp/stompjs";
import {isBlank} from "utils/helpers/objectsHelper";
import {HttpStatus} from "utils/constants/globalConstants";

export const defaultOptions: WebSocketOptions = {
    enableRest: true,
    enableDebug: false,
    maxReconnectAttempts: 5,
    baseReconnectionDelay: 2000,
    subscriptionUserPathPrefix: '/user',
};

const WebSocketProvider: React.FC<WebSocketProviderProps> = ({
    url,
    options = {},
    getAccessToken,
    children
}) => {
    const [stompClient, setStompClient] = useState<Client>();
    const [accessToken, setAccessToken] = useState<string>('');
    const [isConnected, setConnected] = useState<boolean>(false);
    const reconnectAttempt = useRef<number>(0);

    useEffect(() => {
        getAccessToken()
            .then(token => setAccessToken(token))
            .catch(err => console.error('Failed to fetch access token:', err));
        }, [getAccessToken]);

    const userOptions = useMemo(() => {
        return {...defaultOptions, ...options};
    }, [options]);

    const cleanup = (client: Client) => {
        reconnectAttempt.current = 0;
        client.reconnectDelay = userOptions.baseReconnectionDelay!
    };

    const deactivate = (stompClient?: Client) => {
        stompClient?.deactivate()
            .finally(() => {
                setConnected(false);
                cleanup(stompClient);
            });
    }

    const handleFrameError = (client: Client, frame: IFrame) => {
        const errorMessage = frame?.headers['message'];
        if (errorMessage === HttpStatus.UNAUTHORIZED || errorMessage === HttpStatus.FORBIDDEN) {
            deactivate(client);
        }
    }

    const connectSocketClient = (
        onConnected: (client: Client) => void = (_) => {}
    ): void => {
        if (isConnected) return undefined;

        const headers: any = {
            Authorization: `Bearer ${accessToken}`,
        }

        const client = new Client({
            webSocketFactory: () => new WebSocket(url),
            connectHeaders: headers,
            reconnectDelay: userOptions.baseReconnectionDelay
        });

        if (userOptions.enableDebug) client.debug = (log) => {
            console.log(log);
        };

        client.onConnect = (_) => {
            setStompClient(client);
            setConnected(true);
            cleanup(client);
            onConnected(client);
        }

        client.onWebSocketClose = (e) => {
            setConnected(false);
            client.reconnectDelay *= 2;
            if (reconnectAttempt.current < userOptions.maxReconnectAttempts!) {
                reconnectAttempt.current++;
                return;
            }

            client.deactivate()
                .then(() => cleanup(client));
            console.error('Could not reconnect: ', e);
        }

        client.onStompError = (frame) => {
            handleFrameError(client, frame);
            console.error('Stomp error: ', frame);
        }

        client.activate();
    };

    useEffect(() => {
        if (isConnected) deactivate(stompClient);
    }, [accessToken]);

    useEffect(() => {
        if (!isConnected && !isBlank(accessToken)) {
            connectSocketClient()
        }

        return () => {
            if (isConnected) deactivate(stompClient);
        }
    }, [accessToken, stompClient]);

    const value: WebSocketContextType = {
        stompClient,
        isConnected,
        options: userOptions,
        connectSocketClient
    };

    return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>
}

export default WebSocketProvider;
