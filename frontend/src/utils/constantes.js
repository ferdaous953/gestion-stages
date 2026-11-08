// Valeurs identiques a l'ENUM MySQL de la table candidature
export const STATUTS = {
  EN_ATTENTE: { cle: 'EN_ATTENTE', libelle: 'En attente', ton: 'attente' },
  ACCEPTE: { cle: 'ACCEPTE', libelle: 'Acceptée', ton: 'accepte' },
  REFUSE: { cle: 'REFUSE', libelle: 'Refusée', ton: 'refuse' },
}

export const ROLES = {
  ETUDIANT: 'ETUDIANT',
  ENTREPRISE: 'ENTREPRISE',
}

export const NIVEAUX = ['1re année', '2e année', '3e année', 'Master 1', 'Master 2']

export const LETTRE_MIN = 80
