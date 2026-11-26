import { Link } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import Bouton from '../ui/Bouton'
import BadgeStatut from '../ui/BadgeStatut'

// Detail d'une offre (vue etudiant).
// candidature : celle de l'etudiant pour cette offre, s'il a deja postule
function DetailOffre({ offre, candidature, onPostuler }) {
  const entreprise = offre.entreprise ?? {}

  // La description est decoupee en paragraphes (separes par une ligne vide)
  const paragraphes = (offre.description || 'Aucune description fournie.').split('\n\n')

  return (
    <article className="detail-offre">
      <Link to="/offres" className="lien-retour"><ArrowLeft size={16} /> Toutes les offres</Link>

      <p className="detail-offre__entreprise">{entreprise.nomEntreprise}</p>
      <h2 className="detail-offre__titre">{offre.titre}</h2>

      <dl className="infos">
        <div><dt>Secteur</dt><dd>{entreprise.secteur || '—'}</dd></div>
        <div><dt>Adresse</dt><dd>{entreprise.adresse || '—'}</dd></div>
        <div><dt>Publiée le</dt><dd>{formaterDate(offre.createdAt)}</dd></div>
      </dl>

      <div className="detail-offre__action">
        {candidature ? (
          <p className="deja-postule">
            <BadgeStatut statut={candidature.statut} />
            Vous avez postulé le {formaterDate(candidature.dateCandidature)}.
            <Link to="/candidatures" className="lien">Suivre ma candidature</Link>
          </p>
        ) : (
          <Bouton taille="lg" icone={Send} onClick={onPostuler}>Postuler à cette offre</Bouton>
        )}
      </div>

      <h3 className="sous-titre">Description du poste</h3>
      <div className="texte-long">
        {paragraphes.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </article>
  )
}

export default DetailOffre
