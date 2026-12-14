import type { Request, Response } from "express";
import * as companyService from "../services/companyService.js";

/** POST /companies */
export async function createCompany(req: Request, res: Response): Promise<void> {
  const result = await companyService.create(req.body ?? {});
  res.status(result.status === "ok" ? 201 : 400).json(result);
}
