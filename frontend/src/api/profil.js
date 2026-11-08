import { api } from './client'

export const profilApi = {
  obtenir: () => api.get('/profil'),
  modifier: (profil) => api.put('/profil', profil),
}
