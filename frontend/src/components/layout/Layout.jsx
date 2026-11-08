import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, FileText, Inbox, LayoutGrid, LogOut, Search, UserRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../utils/constantes'
import Avatar from '../ui/Avatar'
import Logo from './Logo'

const NAVIGATION = {
  [ROLES.ETUDIANT]: [
    { vers: '/tableau-de-bord', libelle: 'Tableau de bord', court: 'Accueil', icone: LayoutGrid },
    { vers: '/offres', libelle: 'Offres', court: 'Offres', icone: Search },
    { vers: '/candidatures', libelle: 'Mes candidatures', court: 'Suivi', icone: FileText },
    { vers: '/profil', libelle: 'Profil', court: 'Profil', icone: UserRound },
  ],
  [ROLES.ENTREPRISE]: [
    { vers: '/tableau-de-bord', libelle: 'Tableau de bord', court: 'Accueil', icone: LayoutGrid },
    { vers: '/offres', libelle: 'Mes offres', court: 'Offres', icone: Briefcase },
    { vers: '/candidatures', libelle: 'Candidatures reçues', court: 'Reçues', icone: Inbox },
    { vers: '/profil', libelle: 'Profil', court: 'Profil', icone: UserRound },
  ],
}

function Layout() {
  const { utilisateur, deconnecter } = useAuth()
  const liens = NAVIGATION[utilisateur.role]
  const estEntreprise = utilisateur.role === ROLES.ENTREPRISE

  return (
    <div className="appli">
      <aside className="barre">
        <div className="barre__haut">
          <Logo />
        </div>

        <p className="barre__section">{estEntreprise ? 'Espace entreprise' : 'Espace étudiant'}</p>
        <nav className="barre__nav" aria-label="Navigation principale">
          {liens.map(({ vers, libelle, icone: Icone }) => (
            <NavLink key={vers} to={vers} className="nav-lien">
              <Icone size={18} strokeWidth={1.9} />
              <span>{libelle}</span>
            </NavLink>
          ))}
        </nav>

        <div className="barre__bas">
          <div className="compte">
            <Avatar nom={utilisateur.nom} taille={34} forme={estEntreprise ? 'carre' : 'rond'} />
            <div className="compte__texte">
              <span className="compte__nom">{utilisateur.nom}</span>
              <span className="compte__email">{utilisateur.email}</span>
            </div>
            <button className="btn btn--fantome btn--sm btn--icone" onClick={deconnecter} aria-label="Se déconnecter" title="Se déconnecter">
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      <header className="mobile-haut">
        <Logo />
        <button className="btn btn--fantome btn--sm btn--icone" onClick={deconnecter} aria-label="Se déconnecter">
          <LogOut size={18} />
        </button>
      </header>

      <main className="contenu">
        <Outlet />
      </main>

      <nav className="mobile-nav" aria-label="Navigation">
        {liens.map(({ vers, court, icone: Icone }) => (
          <NavLink key={vers} to={vers} className="mobile-nav__lien">
            <Icone size={20} strokeWidth={1.9} />
            <span>{court}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default Layout
