import * as companyRepository from "../repositories/companyRepository.js";
import * as userRepository from "../repositories/userRepository.js";
import { Resultat } from "../interface/result.js";
import { ROLES } from "../interface/roles_states.js";
import type { CreateUser, PublicUser, userWhithCompany } from "../interface/userInterface.js";
import * as userService from "./userService.js";

/**
 * POST /companies : crée l'entreprise ET son premier utilisateur :
 */
export async function create(user: userWhithCompany,): Promise<Resultat<{ company: { id: number; name: string }; user: PublicUser | null }>> {
  if (!user.companyName) {
    return { status: "erreur", message: "companyName est obligatoire" };
  }

  const companyName = user.companyName.trim();

  if (await companyRepository.insertCompany(companyName)) {
    return { status: "erreur", message: `L'entreprise ${companyName} existe déjà` };
  }

  // Le premier utilisateur est un RH du département "Direction"
  const NewUser: CreateUser = {
    name: user.name,
    email: user.email,
    password: user.password,
    job: user.job,
    department: "Direction",
    role: ROLES.rh,
  };
  const problem = await userService.checkNewUser(NewUser);
  if (problem) return problem;

  try {
    const companyId = await companyRepository.insertCompany(companyName);
    const userId = await userService.insertUser(companyId, NewUser);

    const user = await userRepository.findUserById(userId);
    return {
      status: "ok",
      data: { company: { id: companyId, name: companyName }, user },
    };
  } catch (error) {
    console.error(error);
    return { status: "erreur", message: "Enregistrement impossible" };
  }
}
