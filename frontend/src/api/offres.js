import { api } from './client'

export const offresApi = {
  lister: () => api.get('/offres'),
  obtenir: (id) => api.get(`/offres/${id}`),
  // Entreprise connectee (identifiee par le token)
  listerMesOffres: () => api.get('/offres/mes-offres'),
  creer: (offre) => api.post('/offres', offre),
  modifier: (id, offre) => api.put(`/offres/${id}`, offre),
  supprimer: (id) => api.delete(`/offres/${id}`),
}
