import type { RoleName, StateName } from "./roles_states.ts";

/** Utilisateur tel qu'on l'envoie au front : jamais de mot de passe */
export interface PublicUser {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  job: string;
  createdAt: string;
  lastActiveAt: string;
  companyId: number;
  department: string;
  role: RoleName;
  state: StateName;
}

export interface UserWithPassword extends PublicUser{
  password:string;
}

/** Données nécessaires pour insérer un utilisateur */
export interface NewUser {
  name: string;
  email: string;
  passwordHash: string;
  phone: string | null;
  job: string;
  companyId: number;
  departmentId: number;
  role: RoleName;
}


/** Contenu du JWT : le minimum utile pour autoriser une requête sans interroger la base */
export interface AuthPayload {
  userId: number;
  companyId: number;
  role: RoleName;
}

/** POST /companies */
export interface userWhithCompany {
  companyName: string;
  name: string;
  email: string;
  password: string;
  job: string;
}

/** POST /auth/login */
export interface Login {
  email: string;
  password: string;
}

/** POST /users (réservé au RH) : le département est donné par son nom, il est créé s'il n'existe pas */
export interface CreateUser {
  name: string;
  email: string;
  password: string;
  job: string;
  phone?: string | null;
  department: string;
  role: RoleName;
}

/** PATCH /users/me : tous les champs sont facultatifs */
export interface UpdateProfile {
  name?: string;
  job?: string;
  phone?: string | null;
}
