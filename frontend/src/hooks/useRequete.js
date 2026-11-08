import { useCallback, useEffect, useState } from 'react'

// Les trois etats indispensables : donnees, chargement, erreur.
export function useRequete(appel, valeurInitiale = []) {
  const [donnees, setDonnees] = useState(valeurInitiale)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  const recharger = useCallback(async ({ silencieux = false } = {}) => {
    try {
      if (!silencieux) setChargement(true)
      setErreur(null)
      setDonnees(await appel())
    } catch (e) {
      setErreur(e.message)
    } finally {
      setChargement(false)
    }
  }, [appel])

  useEffect(() => {
    recharger()
  }, [recharger])

  return { donnees, setDonnees, chargement, erreur, recharger }
}
