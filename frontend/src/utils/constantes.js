// Valeurs identiques a l'ENUM MySQL de la table candidature (et a l'enum Java Statut)
export const STATUTS = {
  EN_ATTENTE: { libelle: 'En attente', couleur: 'attente' },
  ACCEPTE: { libelle: 'Acceptée', couleur: 'accepte' },
  REFUSE: { libelle: 'Refusée', couleur: 'refuse' },
}

export const ROLES = {
  ETUDIANT: 'ETUDIANT',
  ENTREPRISE: 'ENTREPRISE',
}

export const NIVEAUX = ['1re année', '2e année', '3e année', 'Master 1', 'Master 2']

// Longueur minimale de la lettre de motivation
export const LETTRE_MIN = 80

// Modele propose a l'entreprise pour rediger la description d'une offre
export const MODELE_DESCRIPTION = `Missions :
- …

Profil recherché :
- …

Durée : … mois, à partir de …`
