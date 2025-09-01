// src/utils/websocket.js
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let stompClient = null;

export const connectWebSocket = (onMessageReceived) => {
  // Connexion au backend WebSocket
  const socket = new SockJS("http://localhost:8080/ws");

  stompClient = new Client({
    webSocketFactory: () => socket,
    onConnect: () => {
      console.log("✅ WebSocket connecté");

      // Abonnement au topic /topic/notification
      stompClient.subscribe("/topic/notification", (message) => {
        if (message.body) {
          onMessageReceived(message.body);
        }
      });
    },
    onDisconnect: () => {
      console.log("❌ WebSocket déconnecté");
    },
    debug: (str) => {
      // console.log(str);
    },
  });

  stompClient.activate();
};

export const disconnectWebSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
  }
};
