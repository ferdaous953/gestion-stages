import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Building2, CalendarDays, MapPin, Send } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import Avatar from '../ui/Avatar'
import Bouton from '../ui/Bouton'
import BadgeStatut from '../ui/BadgeStatut'

function Paragraphes({ texte }) {
  if (!texte?.trim()) return <p className="texte-doux">Aucune description fournie.</p>
  return texte.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)
}

// candidature : celle de l'etudiant connecte pour cette offre (ou undefined)
function OffreDetail({ offre, candidature, onPostuler }) {
  const e = offre.entreprise ?? {}

  return (
    <article className="offre-detail">
      <Link to="/offres" className="lien-retour"><ArrowLeft size={16} /> Toutes les offres</Link>

      <header className="offre-detail__entete">
        <Avatar nom={e.nomEntreprise} taille={52} forme="carre" />
        <div>
          <p className="offre-detail__entreprise">{e.nomEntreprise}</p>
          <h2 className="offre-detail__titre">{offre.titre}</h2>
        </div>
      </header>

      <dl className="faits">
        {e.secteur && <div><dt><Building2 size={15} /> Secteur</dt><dd>{e.secteur}</dd></div>}
        {e.adresse && <div><dt><MapPin size={15} /> Adresse</dt><dd>{e.adresse}</dd></div>}
        <div><dt><CalendarDays size={15} /> Publiée le</dt><dd>{formaterDate(offre.createdAt)}</dd></div>
      </dl>

      <div className="offre-detail__action">
        {candidature ? (
          <div className="deja-postule">
            <div>
              <p className="deja-postule__titre">Vous avez postulé le {formaterDate(candidature.dateCandidature)}</p>
              <BadgeStatut statut={candidature.statut} />
            </div>
            <Bouton as={Link} to="/candidatures" variante="secondaire" taille="sm" iconeFin={ArrowRight}>
              Suivre
            </Bouton>
          </div>
        ) : (
          <Bouton taille="lg" icone={Send} onClick={onPostuler}>Postuler à cette offre</Bouton>
        )}
      </div>

      <section className="prose">
        <h3>Description du poste</h3>
        <Paragraphes texte={offre.description} />
      </section>
    </article>
  )
}

export default OffreDetail
