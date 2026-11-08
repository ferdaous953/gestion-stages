import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { formaterRelatif } from '../../utils/dates'
import Avatar from '../ui/Avatar'
import BadgeStatut from '../ui/BadgeStatut'

function OffreLigne({ offre, active, statut }) {
  const e = offre.entreprise ?? {}
  return (
    <Link to={`/offres/${offre.idOffre}`} className={`offre-ligne ${active ? 'offre-ligne--active' : ''}`}
      aria-current={active ? 'true' : undefined}>
      <Avatar nom={e.nomEntreprise} taille={40} forme="carre" />
      <div className="offre-ligne__texte">
        <p className="offre-ligne__titre">{offre.titre}</p>
        <p className="offre-ligne__meta">
          <span>{e.nomEntreprise}</span>
          {e.adresse && <><span className="sep" /><MapPin size={13} /><span className="tronque">{e.adresse.split(',').pop().trim()}</span></>}
        </p>
        <div className="offre-ligne__pied">
          {statut ? <BadgeStatut statut={statut} /> : e.secteur && <span className="etiquette">{e.secteur}</span>}
          <span className="offre-ligne__date">{formaterRelatif(offre.createdAt)}</span>
        </div>
      </div>
    </Link>
  )
}

export default OffreLigne
