import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Plane, Send } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import { codeEntreprise, numeroVol, ville } from '../../utils/format'
import Bouton from '../ui/Bouton'
import Tampon from '../ui/Tampon'

function Paragraphes({ texte }) {
  if (!texte?.trim()) return <p className="texte-doux">Aucune description fournie.</p>
  return texte.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)
}

// candidature : celle de l'etudiant connecte pour cette offre (ou undefined)
function OffreDetail({ offre, candidature, onPostuler }) {
  const e = offre.entreprise ?? {}

  return (
    <article className="offre-detail" key={offre.idOffre}>
      <Link to="/offres" className="lien-retour"><ArrowLeft size={16} /> Toutes les offres</Link>

      <header className="itineraire">
        <div className="itineraire__point">
          <span className="itineraire__code">{codeEntreprise(e.nomEntreprise)}</span>
          <span className="itineraire__nom">{e.nomEntreprise}</span>
        </div>
        <div className="itineraire__trajet" aria-hidden="true">
          <span className="itineraire__avion"><Plane size={18} /></span>
        </div>
        <div className="itineraire__point itineraire__point--fin">
          <span className="itineraire__code">{ville(e.adresse).slice(0, 3).toUpperCase()}</span>
          <span className="itineraire__nom">{ville(e.adresse)}</span>
        </div>
      </header>

      <h2 className="offre-detail__titre">{offre.titre}</h2>

      <dl className="champs-billet">
        <div><dt>Vol</dt><dd>{numeroVol(offre)}</dd></div>
        <div><dt>Secteur</dt><dd>{e.secteur || '—'}</dd></div>
        <div><dt>Publiée le</dt><dd>{formaterDate(offre.createdAt)}</dd></div>
        <div><dt>Adresse</dt><dd>{e.adresse || '—'}</dd></div>
      </dl>

      <div className="offre-detail__action">
        {candidature ? (
          <div className="deja-postule">
            <Tampon statut={candidature.statut} date={formaterDate(candidature.dateCandidature, { day: '2-digit', month: 'short' })} />
            <div>
              <p className="deja-postule__titre">Vous avez postulé le {formaterDate(candidature.dateCandidature)}.</p>
              <Bouton as={Link} to="/candidatures" variante="secondaire" taille="sm" iconeFin={ArrowRight}>
                Suivre ma candidature
              </Bouton>
            </div>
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
