import type {WebSocketContextType} from 'providers/WebSockerProvider/types';
import { createContext } from 'react';

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

export default WebSocketContext;
