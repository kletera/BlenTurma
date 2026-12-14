import type { Request, Response } from "express";
import * as authService from "../services/authService.js";

/** POST /auth/login */
export async function login(req: Request, res: Response): Promise<void> {
  const result = await authService.login(req.body ?? {});
  res.status(result.status === "ok" ? 200 : 400).json(result);
}
