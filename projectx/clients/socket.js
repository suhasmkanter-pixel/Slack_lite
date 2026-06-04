import { io } from "socket.io-client";

// URL of your Express/Node.js backend server
const URL = "http://localhost:8001";

export const socket = io(URL, {
  autoConnect: true,     // Starts the connection process immediately
  withCredentials: true  // 👈 Crucial: Sends your 'jwt_token' cookie to the WebSocket server
});
