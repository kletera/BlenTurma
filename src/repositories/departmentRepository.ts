import type { ResultSetHeader } from "mysql2/promise";
import { pool } from "../config/database.js";

/**
 * Renvoie l'identifiant du département, après l'avoir créé s'il n'existe pas.
 * LAST_INSERT_ID(id_department) fait renvoyer l'identifiant EXISTANT par insertId quand le nom est déjà présent.
 */
export async function findOrCreateId(name: string,): Promise<number> {
  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO department (name_department) VALUES (?)
     ON DUPLICATE KEY UPDATE id_department = LAST_INSERT_ID(id_department)`,
    [name],
  );
  return result.insertId;
}
