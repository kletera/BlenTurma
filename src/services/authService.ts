import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userRepository from "../repositories/userRepository.js";
import type { Resultat } from "../interface/result.js";
import type { Login, PublicUser } from "../interface/userInterface.js";

const JWT_SECRET = process.env.JWT_SECRET ?? "";
const JWT_EXPIRES_IN_SECONDS = Number(process.env.JWT_EXPIRES_IN_SECONDS ?? 3600);

/** POST /auth/login */
export async function login(dto: Login): Promise<Resultat<{ token: string; user: PublicUser }>> {
  if (!dto.email || !dto.password) {
    return { status: "erreur", message: "email et password sont obligatoires" };
  }

  const found = await userRepository.findUserByEmail(dto.email.trim().toLowerCase());

  // Même message si l'email n'existe pas ou si le mot de passe est faux
  if (!found || !(await bcrypt.compare(dto.password, found.password))) {
    return { status: "erreur", message: "Email ou mot de passe incorrect" };
  }

  const { password: _passwordHash, ...user } = found; // retire le hash avant de répondre
  const token = jwt.sign({ userId: user.id, companyId: user.companyId, role: user.role }, JWT_SECRET, {
    algorithm: "HS256",
  });
  return { status: "ok", message: "Connexion réussie", data: { token, user } };
}
