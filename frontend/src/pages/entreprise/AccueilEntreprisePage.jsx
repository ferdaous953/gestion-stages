import { Link } from 'react-router-dom'
import { Briefcase, Hourglass, Plus, UserCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useRequete } from '../../hooks/useRequete'
import { offresApi } from '../../api/offres'
import { candidaturesApi } from '../../api/candidatures'
import Indicateur from '../../components/ui/Indicateur'
import Chargement from '../../components/ui/Chargement'
import EtatVide from '../../components/ui/EtatVide'
import Bouton from '../../components/ui/Bouton'
import ListeCandidatures from '../../components/candidatures/ListeCandidatures'

// Tableau de bord de l'entreprise
function AccueilEntreprisePage() {
  const { utilisateur } = useAuth()
  const { donnees: offres, chargement: chargementOffres } = useRequete(offresApi.listerMesOffres)
  const { donnees: candidatures, chargement: chargementCandidatures } = useRequete(candidaturesApi.lister)

  const aTraiter = candidatures.filter((c) => c.statut === 'EN_ATTENTE').length
  const acceptees = candidatures.filter((c) => c.statut === 'ACCEPTE').length

  // Nombre de candidatures recues pour une offre
  function nombreCandidatures(offre) {
    return candidatures.filter((c) => c.offre?.idOffre === offre.idOffre).length
  }

  return (
    <div className="page">
      <section className="accueil">
        <div>
          <h1 className="accueil__titre">{utilisateur.nom}</h1>
          <p className="accueil__phrase">
            {aTraiter > 0 ? `${aTraiter} candidature(s) attendent votre réponse.` : 'Aucune candidature en attente.'}
          </p>
          <div className="boutons">
            <Bouton as={Link} to="/offres" icone={Plus}>Publier une offre</Bouton>
            {aTraiter > 0 && <Bouton as={Link} to="/candidatures" variante="secondaire">Traiter les candidatures</Bouton>}
          </div>
        </div>
      </section>

      <section className="indicateurs">
        <Indicateur libelle="Offres publiées" valeur={offres.length} icone={Briefcase} />
        <Indicateur libelle="Candidatures à traiter" valeur={aTraiter} couleur="attente" icone={Hourglass} />
        <Indicateur libelle="Candidats acceptés" valeur={acceptees} couleur="accepte" icone={UserCheck} />
      </section>

      <div className="colonnes">
        <section>
          <div className="bloc__entete">
            <h2>Candidatures récentes</h2>
            <Link to="/candidatures" className="lien">Toutes les candidatures</Link>
          </div>
          {chargementCandidatures ? <Chargement /> : candidatures.length === 0 ? (
            <EtatVide titre="Aucune candidature reçue" texte="Elles s’afficheront ici dès qu’un étudiant postule." />
          ) : (
            <ListeCandidatures candidatures={candidatures} pourEntreprise />
          )}
        </section>

        <section>
          <div className="bloc__entete">
            <h2>Mes offres</h2>
            <Link to="/offres" className="lien">Gérer</Link>
          </div>
          {chargementOffres ? <Chargement /> : offres.length === 0 ? (
            <EtatVide titre="Aucune offre publiée" />
          ) : (
            <ul className="liste">
              {offres.slice(0, 5).map((o) => (
                <li key={o.idOffre}>
                  <Link to={`/candidatures?offre=${o.idOffre}`} className="carte ligne-offre">
                    <strong>{o.titre}</strong>
                    <span className="texte-doux petit">{nombreCandidatures(o)} candidature(s)</span>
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

export default AccueilEntreprisePage
