
export interface Resultat<T = never> {
  status: "ok" | "erreur";
  message?: string;
  data?: T;
}
