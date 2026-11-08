import { offresApi } from '../api/offres'
import { useRequete } from './useRequete'

// Toutes les offres publiees (vue etudiant)
export function useOffres() {
  const { donnees, ...reste } = useRequete(offresApi.lister)
  return { offres: donnees, ...reste }
}

// Les offres de l'entreprise connectee
export function useMesOffres() {
  const { donnees, ...reste } = useRequete(offresApi.listerMesOffres)
  return { offres: donnees, ...reste }
}
