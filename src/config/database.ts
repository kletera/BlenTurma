import "dotenv/config";
import mysql from "mysql2/promise";

// Pool de connexions : des connexions
export const pool = mysql.createPool({
  host: process.env["DB_HOST"] ,
  port: Number(process.env["DB_PORT"]),
  user: process.env["DB_USER"],
  password: process.env["DB_PASSWORD"] ,
  database: process.env["DB_NAME"],
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
});

// Vérifie que la base répond
export async function checkDatabaseConnection(): Promise<void> {
  const connection = await pool.getConnection();
  connection.release();
}
