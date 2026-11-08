import { profilApi } from '../api/profil'
import { useRequete } from './useRequete'

export function useProfil() {
  const { donnees, ...reste } = useRequete(profilApi.obtenir, null)
  return { profil: donnees, ...reste }
}
