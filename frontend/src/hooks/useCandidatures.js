import { useCallback } from 'react'
import { candidaturesApi } from '../api/candidatures'
import { useCelebrer, useNotifier } from '../context/NotificationContext'
import { useRequete } from './useRequete'

const MESSAGES = {
  ACCEPTE: 'Candidature acceptée.',
  REFUSE: 'Candidature refusée.',
  EN_ATTENTE: 'Candidature remise en attente.',
}

// Etudiant : ses candidatures. Entreprise : celles recues.
export function useCandidatures() {
  const { donnees, ...reste } = useRequete(candidaturesApi.lister)
  return { candidatures: donnees, ...reste }
}

// Entreprise : liste + changement de statut avec mise a jour immediate de la liste
export function useGestionCandidatures() {
  const { donnees, setDonnees, ...reste } = useRequete(candidaturesApi.lister)
  const notifier = useNotifier()
  const celebrer = useCelebrer()

  const changerStatut = useCallback(async (candidature, statut) => {
    try {
      const maj = await candidaturesApi.changerStatut(candidature.id, statut)
      setDonnees((liste) => liste.map((c) => (c.id === candidature.id ? { ...c, ...maj, statut } : c)))
      notifier(`${MESSAGES[statut]} ${candidature.etudiant?.nom ?? ''}`.trim())
      if (statut === 'ACCEPTE') celebrer()
    } catch (e) {
      notifier(e.message, 'erreur')
    }
  }, [setDonnees, notifier, celebrer])

  return { candidatures: donnees, changerStatut, ...reste }
}
