import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, Inbox, LayoutGrid, LogOut, Search, Ticket, UserRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../utils/constantes'
import Avatar from '../ui/Avatar'
import Logo from './Logo'

const NAVIGATION = {
  [ROLES.ETUDIANT]: [
    { vers: '/tableau-de-bord', libelle: 'Accueil', icone: LayoutGrid },
    { vers: '/offres', libelle: 'Offres', icone: Search },
    { vers: '/candidatures', libelle: 'Mes candidatures', court: 'Suivi', icone: Ticket },
    { vers: '/profil', libelle: 'Profil', icone: UserRound },
  ],
  [ROLES.ENTREPRISE]: [
    { vers: '/tableau-de-bord', libelle: 'Accueil', icone: LayoutGrid },
    { vers: '/offres', libelle: 'Mes offres', court: 'Offres', icone: Briefcase },
    { vers: '/candidatures', libelle: 'Candidatures', court: 'Reçues', icone: Inbox },
    { vers: '/profil', libelle: 'Profil', icone: UserRound },
  ],
}

function Layout() {
  const { utilisateur, deconnecter } = useAuth()
  const liens = NAVIGATION[utilisateur.role]
  const estEntreprise = utilisateur.role === ROLES.ENTREPRISE

  return (
    <div className="appli">
      <header className="entete">
        <div className="entete__interieur">
          <Logo />

          <nav className="entete__nav" aria-label="Navigation principale">
            {liens.map(({ vers, libelle, icone: Icone }) => (
              <NavLink key={vers} to={vers} className="nav-pilule">
                <Icone size={16} strokeWidth={2} />
                <span>{libelle}</span>
              </NavLink>
            ))}
          </nav>

          <div className="entete__compte">
            <div className="compte__texte">
              <span className="compte__nom">{utilisateur.nom}</span>
              <span className="compte__role">{estEntreprise ? 'Entreprise' : 'Étudiant'}</span>
            </div>
            <Avatar nom={utilisateur.nom} taille={36} forme={estEntreprise ? 'carre' : 'rond'} />
            <button className="btn btn--fantome btn--sm btn--icone" onClick={deconnecter}
              aria-label="Se déconnecter" title="Se déconnecter">
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </header>

      <main className="contenu">
        <Outlet />
      </main>

      <nav className="mobile-nav" aria-label="Navigation">
        {liens.map(({ vers, libelle, court, icone: Icone }) => (
          <NavLink key={vers} to={vers} className="mobile-nav__lien">
            <Icone size={20} strokeWidth={1.9} />
            <span>{court ?? libelle}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default Layout
