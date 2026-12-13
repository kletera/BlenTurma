import cors from "cors";
import express from "express";
import helmet from "helmet";
import { checkDatabaseConnection } from "./config/database.js";

/**
 * app.ts construit l'application Express SANS écouter sur un port.
 * server.ts démarre le serveur (séparation utile pour les tests futurs).
 */
export const app = express();

// En-têtes HTTP de sécurité
app.use(helmet());

// Autorise uniquement le front à appeler l'API depuis un navigateur
app.use(cors({ origin: ("http://localhost:5173").split(",") }));

// Lit le JSON des requêtes (limité à 1 Mo)
app.use(express.json({ limit: "1mb" }));

// Route technique : vérifie que l'API et la base répondent
app.get("/health", async (_req, res) => {
  await checkDatabaseConnection();
  res.json({ status: "ok", database: "up" });
});
