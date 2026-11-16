import { Link } from 'react-router-dom'
import { Plane } from 'lucide-react'
import { codeEntreprise, ville } from '../../utils/format'
import { formaterDate } from '../../utils/dates'
import BadgeStatut from '../ui/BadgeStatut'

// Une offre presentee comme un billet : code entreprise -> ville, talon detachable
function OffreLigne({ offre, active, statut }) {
  const e = offre.entreprise ?? {}
  return (
    <Link to={`/offres/${offre.idOffre}`} className={`billet ${active ? 'billet--actif' : ''}`}
      aria-current={active ? 'true' : undefined}>
      <div className="billet__corps">
        <p className="billet__trajet">
          <span className="billet__code">{codeEntreprise(e.nomEntreprise)}</span>
          <span className="billet__vol"><Plane size={13} /></span>
          <span className="billet__ville">{ville(e.adresse)}</span>
        </p>
        <p className="billet__titre">{offre.titre}</p>
        <p className="billet__entreprise">{e.nomEntreprise}</p>
      </div>
      <div className="billet__talon">
        {statut ? <BadgeStatut statut={statut} /> : <span className="billet__secteur">{e.secteur || 'Offre'}</span>}
        <span className="billet__date">{formaterDate(offre.createdAt, { day: '2-digit', month: 'short' })}</span>
      </div>
    </Link>
  )
}

export default OffreLigne
