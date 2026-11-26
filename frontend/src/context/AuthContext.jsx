import { createContext, useContext, useState } from 'react'
import { authApi } from '../api/auth'
import { jeton } from '../api/client'

// Contexte d'authentification : l'utilisateur connecte est accessible dans toute l'application
const AuthContext = createContext(null)
const CLE_UTILISATEUR = 'gs.utilisateur'

// Au rechargement de la page, on relit l'utilisateur garde dans le navigateur
function lireUtilisateur() {
  try {
    return jeton.lire() ? JSON.parse(localStorage.getItem(CLE_UTILISATEUR)) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(lireUtilisateur)

  function enregistrer(u) {
    localStorage.setItem(CLE_UTILISATEUR, JSON.stringify(u))
    setUtilisateur(u)
  }

  async function connecter(email, motDePasse) {
    const reponse = await authApi.connecter(email, motDePasse) // { token, utilisateur }
    jeton.ecrire(reponse.token)
    enregistrer(reponse.utilisateur)
  }

  // Apres l'inscription, on connecte directement le nouvel utilisateur
  async function inscrire(donnees) {
    await authApi.inscrire(donnees)
    await connecter(donnees.email, donnees.motDePasse)
  }

  async function deconnecter() {
    try {
      await authApi.deconnecter()
    } catch {
      // token deja invalide cote serveur : on nettoie quand meme
    }
    jeton.effacer()
    localStorage.removeItem(CLE_UTILISATEUR)
    setUtilisateur(null)
  }

  // Apres une modification du profil (le nom affiche dans l'en-tete)
  function mettreAJour(champs) {
    enregistrer({ ...utilisateur, ...champs })
  }

  return (
    <AuthContext.Provider value={{ utilisateur, connecter, inscrire, deconnecter, mettreAJour }}>
      {children}
    </AuthContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
