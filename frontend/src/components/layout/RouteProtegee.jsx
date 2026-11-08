import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

// S'authentifier : tous les cas d'utilisation passent par ici (<<include>>)
export function RouteProtegee() {
  const { utilisateur } = useAuth()
  const location = useLocation()
  if (!utilisateur) return <Navigate to="/connexion" replace state={{ depuis: location.pathname }} />
  return <Outlet />
}

// Pages publiques : un utilisateur deja connecte va directement a son tableau de bord
export function RoutePublique() {
  const { utilisateur } = useAuth()
  if (utilisateur) return <Navigate to="/tableau-de-bord" replace />
  return <Outlet />
}

// Meme URL, page differente selon le role
export function SelonRole({ etudiant, entreprise }) {
  const { utilisateur } = useAuth()
  return utilisateur.role === 'ENTREPRISE' ? entreprise : etudiant
}
