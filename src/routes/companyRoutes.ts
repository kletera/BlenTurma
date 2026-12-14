import { Router } from "express";
import * as companyController from "../controllers/companyController.js";

export const companyRoutes = Router();

// un visiteur crée l'espace de son entreprise
companyRoutes.post("/company", companyController.createCompany);
