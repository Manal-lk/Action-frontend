import {useContext, useEffect, useRef} from 'react';
import {ACK_MODE, CONSECUTIVE_SLASH_PATTERN} from 'utils/constants/globalConstants.ts';
import WebSocketContext from '@/providers/WebSockerProvider/WebSocketContext.ts';
import {Client, type StompSubscription} from "@stomp/stompjs";

type WebSocketSubscription = {
  destination: string;
  handle: StompSubscription;
  callback: (data: any) => void;
}

const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }

  const subscriptions = useRef(new Set<WebSocketSubscription>());

  const {
    stompClient,
    isConnected,
    options,
    connectSocketClient
  } = context;

  const subscribeToDestination = <T>(destination: string, callback: (response: T) => void, ack: ACK_MODE = ACK_MODE.AUTO) => {
      if ([...subscriptions.current].find(subscription => subscription.destination === destination)) return;

    const subscribeCb = (client: Client) => {
      const subscription = client.subscribe(destination, (message) => {
        callback(options.enableRest ? JSON.parse(message.body) : message.body);
        if (ack === ACK_MODE.CLIENT || ack === ACK_MODE.CLIENT_INDIVIDUAL) {
          message.ack();
        }
      }, { ack });

      subscriptions.current.add({destination, handle: subscription, callback});
    };

    if (stompClient && isConnected) {
      subscribeCb(stompClient);
    } else {
      connectSocketClient(subscribeCb);
    }
  };

  const subscribeToUserDestination = <T>(destination: string, callback: (response: T) => void, ack?: ACK_MODE) => {
    subscribeToDestination(
        [options.subscriptionUserPathPrefix, destination]
            .join('/')
            .replace(CONSECUTIVE_SLASH_PATTERN, '/'),
        callback,
        ack
    );
  };

  const sendMessage = (destination: string, message?: any) => {
    const sendMessageCb = (client: Client) => {
      client.publish({
        destination,
        body: options.enableRest && message ? JSON.stringify(message) : message
      });
    };

    if (stompClient && isConnected) {
      sendMessageCb(stompClient);
    } else {
      connectSocketClient(sendMessageCb);
    }
  };

  const unsubscribe = () => {
    subscriptions.current.forEach(subscription => subscription.handle.unsubscribe());
  }

  useEffect(() => {
    if (!stompClient || !isConnected) return;

    unsubscribe();
    subscriptions.current.forEach(subscription => {
      subscription.handle = stompClient.subscribe(subscription.destination, (message) => {
        subscription.callback(options.enableRest ? JSON.parse(message.body) : message.body);
      });
    });
  }, [stompClient, isConnected]);

  useEffect(() => {
    return () => {
      unsubscribe();
      subscriptions.current = new Set<WebSocketSubscription>();
    }
  }, []);

  return {
    isConnected,
    sendMessage,
    subscribeToDestination,
    subscribeToUserDestination,
  };
};

export default useWebSocket;
