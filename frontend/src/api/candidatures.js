import { api } from './client'

export const candidaturesApi = {
  // Etudiant : ses candidatures. Entreprise : les candidatures recues sur ses offres.
  lister: () => api.get('/candidatures'),
  // -> 201, candidature au statut EN_ATTENTE ; 409 si deja postule
  postuler: (offreId, lettreMotivation) => api.post('/candidatures', { offreId, lettreMotivation }),
  changerStatut: (id, statut) => api.put(`/candidatures/${id}/statut`, { statut }),
}
