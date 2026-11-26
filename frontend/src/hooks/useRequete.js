import { useCallback, useEffect, useState } from 'react'

// Charge des donnees depuis l'API et gere les trois etats : donnees, chargement, erreur.
// Exemple : const { donnees: offres, chargement, erreur } = useRequete(offresApi.lister)
export function useRequete(appelApi, valeurInitiale = []) {
  const [donnees, setDonnees] = useState(valeurInitiale)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  const recharger = useCallback(async () => {
    setErreur(null)
    try {
      setDonnees(await appelApi())
    } catch (e) {
      setErreur(e.message)
    } finally {
      setChargement(false)
    }
  }, [appelApi])

  // Premier chargement a l'affichage de la page
  useEffect(() => {
    recharger()
  }, [recharger])

  return { donnees, setDonnees, chargement, erreur, recharger }
}
