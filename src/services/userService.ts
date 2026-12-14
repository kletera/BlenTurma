import bcrypt from "bcrypt";
import { pool } from "../config/database.js";
import * as departmentRepository from "../repositories/departmentRepository.js";
import * as userRepository from "../repositories/userRepository.js";
import { ROLES } from "../interface/roles_states.js";
import type { Resultat } from "../interface/result.js";
import type { CreateUser, PublicUser } from "../interface/userInterface.js";

// Mêmes formats que les CHECK du schéma SQL (la base reste le filet de sécurité)
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_REGEX = /^\+?[0-9]{7,14}$/;

/**
 * Vérifie les données d'un nouvel utilisateur (comme $validator->validate() en Symfony).
 * Renvoie le problème trouvé, ou null si tout est correct.
 */
export async function checkNewUser(user: CreateUser): Promise<Resultat | null> {
  if (!user.name || !user.email || !user.password || !user.department) {
    return { status: "erreur", message: "Le nom, l'email, le mot de passe et le department sont obligatoires" };
  }
  const email = user.email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(email)) {
    return { status: "erreur", message: "Le format de l'email est invalide" };
  }
  if (!Object.values(ROLES).includes(user.role)) {
    return { status: "erreur", message: "Rôle invalide : employé, RH ou admin" };
  }
  if (user.password.length < 12) {
    return { status: "erreur", message: `Le mot de passe doit contenir au moins ${12} caractères` };
  }
  if (user.phone && !PHONE_REGEX.test(user.phone)) {
    return { status: "erreur", message: "Le format du téléphone est invalide" };
  }
  if (await userRepository.emailExists(email)) {
    return { status: "erreur", message: `Le compte ${email} existe déjà` };
  }
  return null;
}

/** Insère l'utilisateur (mot de passe haché) et renvoie son identifiant. */
export async function insertUser(companyId: number, user: CreateUser): Promise<number> {
  const passwordHash = await bcrypt.hash(user.password, 12);
  const departmentId = await departmentRepository.findOrCreateId(user.department.trim());

  return userRepository.create(
    {
      name: user.name.trim(),
      email: user.email.trim().toLowerCase(),
      passwordHash,
      phone: user.phone ?? null,
      job: user.job.trim() ?? null,
      companyId,
      departmentId,
      role: user.role,
    },
  );
}

/** GET /users : profil de l'utilisateur connecté */
export async function getUser(email: string): Promise<Resultat<PublicUser>> {
  const user = await userRepository.findUserByEmail(email);
  if (!user) {
    return { status: "erreur", message: "Utilisateur introuvable" };
  }
  return { status: "ok", data: user };
}