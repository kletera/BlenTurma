// dotenv doit être le TOUT PREMIER import : il charge le .env avant que les autres fichiers lisent process.env
import "dotenv/config";
import http from "node:http";
import { app } from "./app.js";
import { checkDatabaseConnection } from "./config/database.js";
import { initSocket } from "./sockets/index.js";

const port = Number(process.env.PORT ?? 3000);

async function start(): Promise<void> {
  // On vérifie la base avant de démarrer : si elle ne répond pas, on s'arrête avec un message clair
  await checkDatabaseConnection();
  console.log("Base de données connectée");

  // Socket.io et Express partagent le même serveur HTTP, donc le même port
  const httpServer = http.createServer(app);
  initSocket(httpServer);

  httpServer.listen(port, () => {
    console.log(`API BlenTurma démarrée sur http://localhost:${port}`);
  });
}

start().catch((error: unknown) => {
  console.error("Impossible de démarrer l'API :", error);
  process.exit(1);
});