export enum Role {
  ADMIN = 'ADMIN',
  CONDUCTEUR = 'CONDUCTEUR',
  CHEF_CHANTIER = 'CHEF_CHANTIER',
}

export enum StatutChantier {
  PLANIFIE = 'PLANIFIE',
  EN_COURS = 'EN_COURS',
  SUSPENDU = 'SUSPENDU',
  TERMINE = 'TERMINE',
}

export enum Gravite {
  FAIBLE = 'FAIBLE',
  MOYENNE = 'MOYENNE',
  CRITIQUE = 'CRITIQUE',
}

export enum StatutNonConformite {
  OUVERTE = 'OUVERTE',
  EN_CORRECTION = 'EN_CORRECTION',
  CLOTUREE = 'CLOTUREE',
}