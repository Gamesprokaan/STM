import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 3000;

const wss = new WebSocketServer({ port: PORT });

console.log("✅ WebSocket Server Çalışıyor | Port:", PORT);

wss.on("connection", (socket) => {
  console.log("✅ Minecraft bağlandı!");

  socket.send("✅ Render WebSocket sunucusuna hoş geldin!");

  socket.on("message", (msg) => {
    console.log("📩 Mesaj:", msg.toString());
    socket.send("Minecraft → Sunucu: " + msg.toString());
  });

  socket.on("close", () => {
    console.log("❌ Bağlantı kapandı.");
  });
});
