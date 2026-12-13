import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";


export function initSocket(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: { origin: ("http://localhost:5173").split(",") },
  });

  return io;
}
