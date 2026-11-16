import { Link } from 'react-router-dom'
import { ArrowRight, CircleCheck, Hourglass, Search, Send, Ticket } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useOffres } from '../hooks/useOffres'
import { useCandidatures } from '../hooks/useCandidatures'
import Indicateur from '../components/ui/Indicateur'
import Chargement from '../components/ui/Chargement'
import EtatVide from '../components/ui/EtatVide'
import Bouton from '../components/ui/Bouton'
import OffreLigne from '../components/offres/OffreLigne'
import TableauDeparts from '../components/candidatures/TableauDeparts'
import PasseportProfil from '../components/profil/PasseportProfil'

function salutation() {
  const h = new Date().getHours()
  return h < 5 || h >= 18 ? 'Bonsoir' : 'Bonjour'
}

function phrase(attente, acceptees, total) {
  if (total === 0) return 'Vous n’avez pas encore postulé. Commencez par parcourir les offres.'
  const morceaux = []
  if (attente) morceaux.push(`${attente} candidature${attente > 1 ? 's' : ''} en attente`)
  if (acceptees) morceaux.push(`${acceptees} acceptée${acceptees > 1 ? 's' : ''}`)
  return morceaux.length ? `${morceaux.join(', ')}.` : 'Toutes vos candidatures ont reçu une réponse.'
}

function AccueilEtudiantPage() {
  const { utilisateur } = useAuth()
  const { offres, chargement: chOffres } = useOffres()
  const { candidatures, chargement: chCand } = useCandidatures()

  const dejaPostule = new Set(candidatures.map((c) => c.offre?.idOffre))
  const nouvelles = offres.filter((o) => !dejaPostule.has(o.idOffre)).slice(0, 4)
  const compte = (s) => candidatures.filter((c) => c.statut === s).length

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__texte">
          <p className="hero__date">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1 className="hero__titre">
            {salutation()}, <span className="surligne">{utilisateur.nom.split(' ')[0]}</span>.
          </h1>
          <p className="hero__phrase">
            {chCand ? '…' : phrase(compte('EN_ATTENTE'), compte('ACCEPTE'), candidatures.length)}
          </p>
          <div className="hero__actions">
            <Bouton as={Link} to="/offres" icone={Search}>Parcourir les offres</Bouton>
          </div>
        </div>
        <PasseportProfil />
      </section>

      <section className="indicateurs">
        <Indicateur libelle="Candidatures envoyées" valeur={chCand ? '–' : candidatures.length} icone={Send} />
        <Indicateur libelle="En attente de réponse" valeur={chCand ? '–' : compte('EN_ATTENTE')} ton="attente" icone={Hourglass} />
        <Indicateur libelle="Acceptées" valeur={chCand ? '–' : compte('ACCEPTE')} ton="accepte" icone={CircleCheck} />
      </section>

      <div className="colonnes">
        <section className="bloc bloc--nu">
          <header className="bloc__entete">
            <h2>Mes candidatures</h2>
            <Link to="/candidatures" className="lien">Tout voir <ArrowRight size={14} /></Link>
          </header>
          {chCand ? <Chargement lignes={3} hauteur={48} /> : candidatures.length === 0 ? (
            <EtatVide icone={Ticket} titre="Aucune candidature" texte="Vos candidatures s’afficheront ici." compact />
          ) : (
            <TableauDeparts candidatures={candidatures} />
          )}
        </section>

        <section className="bloc bloc--nu">
          <header className="bloc__entete">
            <h2>Offres récentes</h2>
            <Link to="/offres" className="lien">Toutes les offres <ArrowRight size={14} /></Link>
          </header>
          {chOffres ? <Chargement lignes={3} hauteur={92} /> : nouvelles.length === 0 ? (
            <EtatVide icone={Search} titre="Rien de nouveau pour le moment"
              texte="Vous avez postulé à toutes les offres publiées." compact />
          ) : (
            <div className="liste-billets">
              {nouvelles.map((o) => <OffreLigne key={o.idOffre} offre={o} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default AccueilEtudiantPage
