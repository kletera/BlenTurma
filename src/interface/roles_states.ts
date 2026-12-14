/**
 * Valeurs fixes de la base. Les textes doivent être IDENTIQUES à ceux insérés dans schema.sql.
 */
export const ROLES = {
  employe: "employé",
  rh: "RH",
  admin: "admin",
} as const;

export type RoleName = (typeof ROLES)[keyof typeof ROLES];

export const STATES = {
  onligne: "En ligne",
  inactive: "Inactif",
  offligne: "Déconnecté",
} as const;

export type StateName = (typeof STATES)[keyof typeof STATES];
