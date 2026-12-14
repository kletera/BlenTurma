import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { pool } from "../config/database.js";


export async function companyFindByName(name: string): Promise<boolean> {
  const [rows] = await pool.execute<RowDataPacket[]>("SELECT id_servers FROM servers WHERE name_servers = ?", [name]);
  return rows.length > 0;
}

/** Insère l'entreprise et renvoie son identifiant */
export async function insertCompany(name: string): Promise<number> {
  const [result] = await pool.execute<ResultSetHeader>("INSERT INTO servers (name_servers) VALUES (?)", [name]);
  return result.insertId;
}
