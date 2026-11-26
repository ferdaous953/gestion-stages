import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, FileText, Inbox, LayoutGrid, LogOut, Search, UserRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../utils/constantes'
import Avatar from '../ui/Avatar'
import Logo from './Logo'

// Liens du menu selon le role
const MENU_ETUDIANT = [
  { vers: '/tableau-de-bord', libelle: 'Accueil', icone: LayoutGrid },
  { vers: '/offres', libelle: 'Offres', icone: Search },
  { vers: '/candidatures', libelle: 'Mes candidatures', icone: FileText },
  { vers: '/profil', libelle: 'Profil', icone: UserRound },
]
const MENU_ENTREPRISE = [
  { vers: '/tableau-de-bord', libelle: 'Accueil', icone: LayoutGrid },
  { vers: '/offres', libelle: 'Mes offres', icone: Briefcase },
  { vers: '/candidatures', libelle: 'Candidatures', icone: Inbox },
  { vers: '/profil', libelle: 'Profil', icone: UserRound },
]

// Cadre commun a toutes les pages connectees : en-tete + menu + contenu de la page
function Layout() {
  const { utilisateur, deconnecter } = useAuth()
  const estEntreprise = utilisateur.role === ROLES.ENTREPRISE
  const menu = estEntreprise ? MENU_ENTREPRISE : MENU_ETUDIANT

  return (
    <div className="appli">
      <header className="entete">
        <div className="entete__interieur">
          <Logo />

          <nav className="menu">
            {menu.map(({ vers, libelle, icone: Icone }) => (
              <NavLink key={vers} to={vers} className="menu__lien">
                <Icone size={16} />
                <span>{libelle}</span>
              </NavLink>
            ))}
          </nav>

          <div className="compte">
            <div className="compte__texte">
              <strong>{utilisateur.nom}</strong>
              <span>{estEntreprise ? 'Entreprise' : 'Étudiant'}</span>
            </div>
            <Avatar nom={utilisateur.nom} />
            <button className="btn btn--fantome btn--icone" onClick={deconnecter} title="Se déconnecter" aria-label="Se déconnecter">
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </header>

      <main className="contenu">
        {/* Outlet = la page correspondant a l'adresse (Accueil, Offres…) */}
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
