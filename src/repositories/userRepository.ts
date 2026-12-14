import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { Resultat } from "../interface/result.js"
import { pool } from "../config/database.js";
import { STATES } from "../interface/roles_states.js";
import type { NewUser, UserWithPassword, PublicUser } from "../interface/userInterface.js";

// Colonnes renommées pour correspondre aux types TypeScript, sans jamais le mot de passe
const PUBLIC_COLUMNS = `
  u.id_users AS id,
  u.name_users AS name,
  u.email_users AS email,
  u.phone_users AS phone,
  u.job_users AS job,
  u.date_create_users AS createdAt,
  u.date_active_users AS lastActiveAt,
  u.id_servers AS companyId,
  d.name_department AS department,
  r.name_roles AS role,
  s.name_state AS state`;

const JOINS = `
  FROM users u
  JOIN department d ON d.id_department = u.id_department
  JOIN roles r ON r.id_roles = u.id_roles
  JOIN state s ON s.id_state = u.id_state`;

type UserWithHashRow = UserWithPassword & RowDataPacket;

export async function emailExists(email: string): Promise<boolean> {
  const [rows] = await pool.execute<RowDataPacket[]>("SELECT id_users FROM users WHERE email_users = ?", [email]);
  return rows.length > 0;
}

export async function findUserByEmail(email: string): Promise<UserWithPassword | null> {
  const [rows] = await pool.execute<UserWithHashRow[]>(
    `SELECT ${PUBLIC_COLUMNS}, u.password_users AS password ${JOINS} WHERE u.email_users = ?`,
    [email],
  );
  return rows[0] ?? null;
}

type PublicUserRow = PublicUser & RowDataPacket;

export async function findUserById(id: number): Promise<PublicUser | null> {
  const [rows] = await pool.execute<PublicUserRow[]>(`SELECT ${PUBLIC_COLUMNS} ${JOINS} WHERE u.id_users = ?`, [id]);
  return rows[0] ?? null;
}

/** Insère un utilisateur et renvoie son identifiant */
export async function create(user: NewUser): Promise<number> {
  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO users (name_users, password_users, email_users, phone_users, job_users, id_servers, id_department, id_roles, id_state)
     VALUES (?, ?, ?, ?, ?, ?, ?,
       (SELECT id_roles FROM roles WHERE name_roles = ?),
       (SELECT id_state FROM state WHERE name_state = ?))`,
    [
      user.name,
      user.passwordHash,
      user.email,
      user.phone,
      user.job,
      user.companyId,
      user.departmentId,
      user.role,
      STATES.offligne,
    ],
  );
  return result.insertId;
}
