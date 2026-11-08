import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useOffres } from '../hooks/useOffres'
import { useCandidatures } from '../hooks/useCandidatures'
import { formaterRelatif } from '../utils/dates'
import Indicateur from '../components/ui/Indicateur'
import Chargement from '../components/ui/Chargement'
import EtatVide from '../components/ui/EtatVide'
import BadgeStatut from '../components/ui/BadgeStatut'
import Avatar from '../components/ui/Avatar'
import Bouton from '../components/ui/Bouton'
import OffreLigne from '../components/offres/OffreLigne'

function salutation() {
  const h = new Date().getHours()
  return h < 5 || h >= 18 ? 'Bonsoir' : 'Bonjour'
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
      <header className="accueil">
        <p className="accueil__date">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 className="accueil__titre">{salutation()}, {utilisateur.nom.split(' ')[0]}.</h1>
        <div className="accueil__actions">
          <Bouton as={Link} to="/offres" icone={Search}>Parcourir les offres</Bouton>
        </div>
      </header>

      <section className="indicateurs">
        <Indicateur libelle="Candidatures envoyées" valeur={chCand ? '–' : candidatures.length} />
        <Indicateur libelle="En attente de réponse" valeur={chCand ? '–' : compte('EN_ATTENTE')} ton="attente" />
        <Indicateur libelle="Acceptées" valeur={chCand ? '–' : compte('ACCEPTE')} ton="accepte" />
      </section>

      <div className="colonnes">
        <section className="bloc">
          <header className="bloc__entete">
            <h2>Offres à découvrir</h2>
            <Link to="/offres" className="lien">Tout voir <ArrowRight size={14} /></Link>
          </header>
          {chOffres ? <Chargement lignes={3} hauteur={88} /> : nouvelles.length === 0 ? (
            <EtatVide icone={Search} titre="Vous avez postulé à toutes les offres" compact />
          ) : (
            <div className="liste-plate">
              {nouvelles.map((o) => <OffreLigne key={o.idOffre} offre={o} />)}
            </div>
          )}
        </section>

        <section className="bloc">
          <header className="bloc__entete">
            <h2>Dernières candidatures</h2>
            <Link to="/candidatures" className="lien">Suivre <ArrowRight size={14} /></Link>
          </header>
          {chCand ? <Chargement lignes={3} hauteur={56} /> : candidatures.length === 0 ? (
            <EtatVide icone={FileText} titre="Aucune candidature" texte="Vos candidatures apparaîtront ici." compact />
          ) : (
            <ul className="liste-simple">
              {candidatures.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link to="/candidatures" className="ligne-simple">
                    <Avatar nom={c.offre?.entreprise?.nomEntreprise} taille={32} forme="carre" />
                    <div className="ligne-simple__texte">
                      <p className="tronque">{c.offre?.titre}</p>
                      <span>{formaterRelatif(c.dateCandidature)}</span>
                    </div>
                    <BadgeStatut statut={c.statut} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default AccueilEtudiantPage
