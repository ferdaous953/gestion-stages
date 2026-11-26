import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import BadgeStatut from '../ui/BadgeStatut'

// Une offre dans une liste. Un clic ouvre son detail (/offres/:id).
// statut : statut de la candidature de l'etudiant a cette offre (s'il a deja postule)
function CarteOffre({ offre, active = false, statut }) {
  const entreprise = offre.entreprise ?? {}
  return (
    <Link to={`/offres/${offre.idOffre}`} className={`carte-offre ${active ? 'carte-offre--active' : ''}`}>
      <div className="carte-offre__haut">
        <span className="etiquette">{entreprise.secteur || 'Offre'}</span>
        {statut ? <BadgeStatut statut={statut} /> : <span className="texte-doux petit">{formaterDate(offre.createdAt)}</span>}
      </div>
      <p className="carte-offre__titre">{offre.titre}</p>
      <p className="carte-offre__entreprise">{entreprise.nomEntreprise}</p>
      {entreprise.adresse && (
        <p className="carte-offre__lieu"><MapPin size={14} /> {entreprise.adresse}</p>
      )}
    </Link>
  )
}

export default CarteOffre
