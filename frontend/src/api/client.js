// Seul fichier qui connait l'URL du backend et la maniere d'envoyer une requete.
const API_URL = import.meta.env.VITE_API_URL ?? '/api'

const CLE_TOKEN = 'gs.token'

export const jeton = {
  lire: () => localStorage.getItem(CLE_TOKEN),
  ecrire: (token) => localStorage.setItem(CLE_TOKEN, token),
  effacer: () => localStorage.removeItem(CLE_TOKEN),
}

async function requete(path, options = {}) {
  const { headers, ...reste } = options
  const token = jeton.lire()

  let reponse
  try {
    reponse = await fetch(`${API_URL}${path}`, {
      ...reste,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    })
  } catch {
    throw new Error('Serveur injoignable. Vérifiez que le backend est démarré.')
  }

  // Backend arrete : le proxy Vite repond 502/504 sans JSON
  if (reponse.status === 502 || reponse.status === 504) {
    throw new Error('Serveur injoignable. Vérifiez que le backend est démarré (port 8081).')
  }

  // Token expire (le backend garde les sessions en memoire : un redemarrage les efface)
  if (reponse.status === 401 && token && !path.startsWith('/auth/')) {
    jeton.effacer()
    localStorage.removeItem('gs.utilisateur')
    window.location.assign('/connexion')
  }

  // Un DELETE ou un logout reussi renvoie 204 : pas de corps a lire.
  if (reponse.status === 204) return null

  const texte = await reponse.text()
  let donnees = null
  if (texte) {
    try {
      donnees = JSON.parse(texte)
    } catch {
      donnees = null
    }
  }

  if (!reponse.ok) {
    const erreur = new Error(donnees?.erreur ?? (texte || `Erreur HTTP ${reponse.status}`))
    erreur.statut = reponse.status
    throw erreur
  }

  return donnees
}

export const api = {
  get: (path) => requete(path),
  post: (path, body) => requete(path, { method: 'POST', body: JSON.stringify(body ?? {}) }),
  put: (path, body) => requete(path, { method: 'PUT', body: JSON.stringify(body ?? {}) }),
  delete: (path) => requete(path, { method: 'DELETE' }),
}
