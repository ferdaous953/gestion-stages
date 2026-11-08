import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { authApi } from '../api/auth'
import { jeton } from '../api/client'

const AuthContext = createContext(null)
const CLE_UTILISATEUR = 'gs.utilisateur'

function lireUtilisateur() {
  try {
    return jeton.lire() ? JSON.parse(localStorage.getItem(CLE_UTILISATEUR)) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(lireUtilisateur)

  const connecter = useCallback(async (email, motDePasse) => {
    const { token, utilisateur: u } = await authApi.connecter(email, motDePasse)
    jeton.ecrire(token)
    localStorage.setItem(CLE_UTILISATEUR, JSON.stringify(u))
    setUtilisateur(u)
    return u
  }, [])

  const inscrire = useCallback(async (donnees) => {
    await authApi.inscrire(donnees)
    return connecter(donnees.email, donnees.motDePasse)
  }, [connecter])

  const deconnecter = useCallback(async () => {
    try {
      await authApi.deconnecter()
    } catch {
      // token deja expire cote serveur : on nettoie quand meme
    }
    jeton.effacer()
    localStorage.removeItem(CLE_UTILISATEUR)
    setUtilisateur(null)
  }, [])

  // Apres une modification du profil (nom)
  const rafraichir = useCallback((partiel) => {
    setUtilisateur((ancien) => {
      const u = { ...ancien, ...partiel }
      localStorage.setItem(CLE_UTILISATEUR, JSON.stringify(u))
      return u
    })
  }, [])

  const valeur = useMemo(
    () => ({ utilisateur, connecter, inscrire, deconnecter, rafraichir }),
    [utilisateur, connecter, inscrire, deconnecter, rafraichir],
  )

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
