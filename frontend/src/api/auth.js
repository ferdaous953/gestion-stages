import { api } from './client'

export const authApi = {
  // { nom, email, motDePasse, role, + filiere/niveau/cv OU nomEntreprise/secteur/adresse }
  inscrire: (donnees) => api.post('/auth/register', donnees),
  // -> { token, utilisateur }
  connecter: (email, motDePasse) => api.post('/auth/login', { email, motDePasse }),
  deconnecter: () => api.post('/auth/logout'),
}
