import { Link } from 'react-router-dom'
import { CircleCheck, Hourglass, Search, Send } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useRequete } from '../../hooks/useRequete'
import { offresApi } from '../../api/offres'
import { candidaturesApi } from '../../api/candidatures'
import Indicateur from '../../components/ui/Indicateur'
import Chargement from '../../components/ui/Chargement'
import EtatVide from '../../components/ui/EtatVide'
import Bouton from '../../components/ui/Bouton'
import CarteOffre from '../../components/offres/CarteOffre'
import ListeCandidatures from '../../components/candidatures/ListeCandidatures'
import ProgressionProfil from '../../components/profil/ProgressionProfil'

// Tableau de bord de l'etudiant
function AccueilEtudiantPage() {
  const { utilisateur } = useAuth()
  const { donnees: offres, chargement: chargementOffres } = useRequete(offresApi.lister)
  const { donnees: candidatures, chargement: chargementCandidatures } = useRequete(candidaturesApi.lister)

  const enAttente = candidatures.filter((c) => c.statut === 'EN_ATTENTE').length
  const acceptees = candidatures.filter((c) => c.statut === 'ACCEPTE').length

  // Offres auxquelles l'etudiant n'a pas encore postule
  const idsPostules = candidatures.map((c) => c.offre?.idOffre)
  const nouvellesOffres = offres.filter((o) => !idsPostules.includes(o.idOffre)).slice(0, 3)

  const prenom = utilisateur.nom.split(' ')[0]

  return (
    <div className="page">
      <section className="accueil">
        <div>
          <h1 className="accueil__titre">Bonjour, {prenom}</h1>
          <p className="accueil__phrase">
            {candidatures.length === 0
              ? 'Vous n’avez pas encore postulé. Commencez par parcourir les offres.'
              : `${enAttente} candidature(s) en attente, ${acceptees} acceptée(s).`}
          </p>
          <Bouton as={Link} to="/offres" icone={Search}>Parcourir les offres</Bouton>
        </div>
        <ProgressionProfil />
      </section>

      <section className="indicateurs">
        <Indicateur libelle="Candidatures envoyées" valeur={candidatures.length} icone={Send} />
        <Indicateur libelle="En attente de réponse" valeur={enAttente} couleur="attente" icone={Hourglass} />
        <Indicateur libelle="Acceptées" valeur={acceptees} couleur="accepte" icone={CircleCheck} />
      </section>

      <div className="colonnes">
        <section>
          <div className="bloc__entete">
            <h2>Mes candidatures</h2>
            <Link to="/candidatures" className="lien">Tout voir</Link>
          </div>
          {chargementCandidatures ? <Chargement /> : candidatures.length === 0 ? (
            <EtatVide titre="Aucune candidature" texte="Vos candidatures s’afficheront ici." />
          ) : (
            <ListeCandidatures candidatures={candidatures} />
          )}
        </section>

        <section>
          <div className="bloc__entete">
            <h2>Offres récentes</h2>
            <Link to="/offres" className="lien">Toutes les offres</Link>
          </div>
          {chargementOffres ? <Chargement /> : nouvellesOffres.length === 0 ? (
            <EtatVide titre="Rien de nouveau" texte="Vous avez postulé à toutes les offres publiées." />
          ) : (
            <div className="liste">
              {nouvellesOffres.map((o) => <CarteOffre key={o.idOffre} offre={o} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default AccueilEtudiantPage
