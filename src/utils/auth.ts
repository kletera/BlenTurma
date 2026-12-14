import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import type { RoleName } from "../interface/roles_states.js";
import type { AuthPayload } from "../interface/userInterface.ts";

const JWT_SECRET = process.env.JWT_SECRET ?? "";

/** Exige un JWT valide dans l'en-tête "Authorization: Bearer <token>" et le place dans req.user */
export const authenticate: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Token manquant : envoyer l'en-tête Authorization: Bearer <token>" });
    return;
  }

  let payload: AuthPayload;
  try {
    // Vérifie la signature et la date d'expiration (on impose l'algorithme HS256)
    const decoded = jwt.verify(header.slice("Bearer ".length), JWT_SECRET, { algorithms: ["HS256"] });
    if (typeof decoded === "string") throw new Error("Token invalide");
    payload = { userId: decoded.userId, companyId: decoded.companyId, role: decoded.role };
  } catch {
    res.status(401).json({ message: "Token invalide ou expiré" });
    return;
  }

  req.user = payload;
  next();
};

/** À placer APRÈS authenticate : n'autorise que les rôles listés */
export function requireRole(...roles: RoleName[]): RequestHandler {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ message: "Accès refusé pour votre rôle" });
      return;
    }
    next();
  };
}
