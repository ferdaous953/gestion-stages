import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Check, Inbox, Plus, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useMesOffres } from '../hooks/useOffres'
import { useGestionCandidatures } from '../hooks/useCandidatures'
import { formaterRelatif } from '../utils/dates'
import Indicateur from '../components/ui/Indicateur'
import Chargement from '../components/ui/Chargement'
import EtatVide from '../components/ui/EtatVide'
import Avatar from '../components/ui/Avatar'
import Bouton from '../components/ui/Bouton'

function AccueilEntreprisePage() {
  const { utilisateur } = useAuth()
  const { offres, chargement: chOffres } = useMesOffres()
  const { candidatures, chargement: chCand, changerStatut } = useGestionCandidatures()

  const aTraiter = candidatures.filter((c) => c.statut === 'EN_ATTENTE')
  const acceptees = candidatures.filter((c) => c.statut === 'ACCEPTE').length
  const parOffre = (id) => candidatures.filter((c) => c.offre?.idOffre === id)

  return (
    <div className="page">
      <header className="accueil">
        <p className="accueil__date">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 className="accueil__titre">{utilisateur.nom}</h1>
        <div className="accueil__actions">
          <Bouton as={Link} to="/offres?publier=1" icone={Plus}>Publier une offre</Bouton>
        </div>
      </header>

      <section className="indicateurs">
        <Indicateur libelle="Offres publiées" valeur={chOffres ? '–' : offres.length} />
        <Indicateur libelle="Candidatures à traiter" valeur={chCand ? '–' : aTraiter.length} ton="attente" />
        <Indicateur libelle="Candidats acceptés" valeur={chCand ? '–' : acceptees} ton="accepte" />
      </section>

      <div className="colonnes colonnes--large-gauche">
        <section className="bloc">
          <header className="bloc__entete">
            <h2>À traiter</h2>
            <Link to="/candidatures" className="lien">Toutes les candidatures <ArrowRight size={14} /></Link>
          </header>
          {chCand ? <Chargement lignes={3} hauteur={64} /> : aTraiter.length === 0 ? (
            <EtatVide icone={Inbox} titre="Aucune candidature en attente" texte="Vous êtes à jour." compact />
          ) : (
            <ul className="liste-simple">
              {aTraiter.slice(0, 6).map((c) => (
                <li key={c.id} className="ligne-decision">
                  <Link to={`/candidatures?candidature=${c.id}`} className="ligne-simple">
                    <Avatar nom={c.etudiant?.nom} taille={34} />
                    <div className="ligne-simple__texte">
                      <p className="tronque"><strong>{c.etudiant?.nom}</strong></p>
                      <span className="tronque">{c.offre?.titre} · {formaterRelatif(c.dateCandidature)}</span>
                    </div>
                  </Link>
                  <div className="ligne-decision__actions">
                    <Bouton variante="secondaire" taille="sm" icone={X} aria-label={`Refuser ${c.etudiant?.nom}`}
                      title="Refuser" onClick={() => changerStatut(c, 'REFUSE')} />
                    <Bouton variante="succes" taille="sm" icone={Check} aria-label={`Accepter ${c.etudiant?.nom}`}
                      title="Accepter" onClick={() => changerStatut(c, 'ACCEPTE')} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bloc">
          <header className="bloc__entete">
            <h2>Vos offres</h2>
            <Link to="/offres" className="lien">Gérer <ArrowRight size={14} /></Link>
          </header>
          {chOffres ? <Chargement lignes={3} hauteur={52} /> : offres.length === 0 ? (
            <EtatVide icone={Briefcase} titre="Aucune offre publiée" compact
              action={<Bouton as={Link} to="/offres?publier=1" variante="secondaire" taille="sm" icone={Plus}>Publier</Bouton>} />
          ) : (
            <ul className="liste-simple">
              {offres.slice(0, 5).map((o) => {
                const liste = parOffre(o.idOffre)
                const attente = liste.filter((c) => c.statut === 'EN_ATTENTE').length
                return (
                  <li key={o.idOffre}>
                    <Link to={`/candidatures?offre=${o.idOffre}`} className="ligne-simple">
                      <div className="ligne-simple__texte">
                        <p className="tronque">{o.titre}</p>
                        <span>{liste.length} candidature{liste.length > 1 ? 's' : ''}</span>
                      </div>
                      {attente > 0 && <span className="compteur-pastille">{attente}</span>}
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default AccueilEntreprisePage
