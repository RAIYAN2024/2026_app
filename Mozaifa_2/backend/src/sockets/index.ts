import { Server as SocketServer } from "socket.io";

let io: SocketServer | null = null;

// Initialize Socket.IO once
export const initSocket = (server: any) => {
  io = new SocketServer(server, {
    cors: {
      origin: "*", // Change in production
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`🟢 Client connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`🔴 Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

// Getter to use io globally
export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};
