import * as bcrypt from 'bcrypt';
import {
  Chantier, Gravite, LotTechnique, NonConformite, Role,
  StatutChantier, StatutNonConformite, User,
} from '../common';

const passwordHash = bcrypt.hashSync('Password123!', 10); // dev only

export const seedUsers: User[] = [
  { id: 'u-admin', nom: 'Admin', email: 'admin@solive.ma', passwordHash, role: Role.ADMIN },
  { id: 'u-cond', nom: 'Conducteur', email: 'conducteur@solive.ma', passwordHash, role: Role.CONDUCTEUR },
  { id: 'u-chef', nom: 'Chef', email: 'chef@solive.ma', passwordHash, role: Role.CHEF_CHANTIER },
];

export const seedChantiers: Chantier[] = [
  { id: 'c1', nom: 'Residence Atlas', ville: 'Tanger', statut: StatutChantier.EN_COURS, dateDebut: '2026-09-01', dateFinPrevue: '2027-06-30', chefId: 'u-chef' },
  { id: 'c2', nom: 'Voirie Nord', ville: 'Tetouan', statut: StatutChantier.PLANIFIE, dateDebut: '2027-02-01', dateFinPrevue: '2027-08-31' },
  { id: 'c3', nom: 'Bureaux Marina', ville: 'Tanger', statut: StatutChantier.TERMINE, dateDebut: '2025-03-01', dateFinPrevue: '2026-10-31' },
];

export const seedLots: LotTechnique[] = [
  { id: 'l1', chantierId: 'c1', nom: 'Terrassement', budgetPrevu: 300000, avancement: 100 },
  { id: 'l2', chantierId: 'c1', nom: 'Gros oeuvre', budgetPrevu: 900000, avancement: 40 },
];

export const seedIncidents: NonConformite[] = [
  { id: 'n1', chantierId: 'c1', description: 'Garde-corps manquant', gravite: Gravite.CRITIQUE, statut: StatutNonConformite.OUVERTE },
];