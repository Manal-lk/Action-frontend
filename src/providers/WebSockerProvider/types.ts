import type {ReactNode} from 'react';
import {Client} from "@stomp/stompjs";

export type WebSocketOptions = {
  enableRest?: boolean;
  enableDebug?: boolean;
  maxReconnectAttempts?: number;
  baseReconnectionDelay?: number;
  subscriptionUserPathPrefix?: string;
};


export type WebSocketContextType = {
  stompClient: Client | undefined;
  isConnected: boolean;
  options: WebSocketOptions;
  connectSocketClient: (client: (client: Client) => void) => void;
};

export type WebSocketProviderProps = {
  url: string;
  options?: WebSocketOptions;
  getAccessToken: () => Promise<string>;
  children: ReactNode;
};
