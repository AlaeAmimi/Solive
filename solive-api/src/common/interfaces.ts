import { Gravite, Role, StatutChantier, StatutNonConformite } from './enums';

export interface Chantier {
  id: string;
  nom: string;
  ville: string;
  statut: StatutChantier;
  dateDebut: string;
  dateFinPrevue: string;
  chefId?: string;
}

export interface LotTechnique {
  id: string;
  chantierId: string;
  nom: string;
  budgetPrevu: number;
  avancement: number; // 0 to 100
}

export interface RapportJournalier {
  id: string;
  chantierId: string;
  auteurId: string;
  date: string;
  meteo: string;
  effectif: number;
  commentaire: string;
  avancement: number;
}

export interface NonConformite {
  id: string;
  chantierId: string;
  description: string;
  gravite: Gravite;
  statut: StatutNonConformite;
  commentaireCloture?: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface User {
  id: string;
  nom: string;
  email: string;
  passwordHash: string;
  role: Role;
}