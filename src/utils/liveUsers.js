import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 5002 });

function isFrontend(req) {
  const origin = req.headers.origin || "";
  return origin.includes("localhost:5173");
}

wss.on("connection", (ws, req) => {
  ws.isFrontend = isFrontend(req);

  broadcast();

  ws.on("close", () => broadcast());
});

function broadcast() {
  const online = [...wss.clients].filter(
    (client) => client.readyState === WebSocket.OPEN && client.isFrontend
  ).length;

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(String(online));
    }
  });
}

console.log("WS live users running on ws://localhost:5002");
