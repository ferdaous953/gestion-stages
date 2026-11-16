import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Check, Hourglass, Inbox, Plus, UserCheck, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useMesOffres } from '../hooks/useOffres'
import { useGestionCandidatures } from '../hooks/useCandidatures'
import { formaterRelatif } from '../utils/dates'
import { codeEntreprise } from '../utils/format'
import Indicateur from '../components/ui/Indicateur'
import Chargement from '../components/ui/Chargement'
import EtatVide from '../components/ui/EtatVide'
import Avatar from '../components/ui/Avatar'
import Bouton from '../components/ui/Bouton'
import TableauDeparts from '../components/candidatures/TableauDeparts'

function AccueilEntreprisePage() {
  const { utilisateur } = useAuth()
  const { offres, chargement: chOffres } = useMesOffres()
  const { candidatures, chargement: chCand, changerStatut } = useGestionCandidatures()

  // Les plus anciennes d'abord : premier arrive, premier servi
  const aTraiter = candidatures.filter((c) => c.statut === 'EN_ATTENTE').reverse()
  const prochain = aTraiter[0]
  const acceptees = candidatures.filter((c) => c.statut === 'ACCEPTE').length
  const parOffre = (id) => candidatures.filter((c) => c.offre?.idOffre === id)

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__texte">
          <p className="hero__date">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1 className="hero__titre"><span className="surligne">{utilisateur.nom}</span></h1>
          <p className="hero__phrase">
            {chCand ? '…' : aTraiter.length
              ? `${aTraiter.length} candidat${aTraiter.length > 1 ? 's attendent' : ' attend'} votre réponse.`
              : 'Aucune candidature en attente.'}
          </p>
          <div className="hero__actions">
            <Bouton as={Link} to="/offres?publier=1" icone={Plus}>Publier une offre</Bouton>
          </div>
        </div>

        {/* Decision rapide sur le candidat qui attend depuis le plus longtemps */}
        <aside className="passeport prochain">
          <div className="passeport__haut">
            <span className="passeport__titre">À traiter en premier</span>
            {aTraiter.length > 0 && <span className="passeport__pourcent">{aTraiter.length}</span>}
          </div>
          {chCand ? <div className="passeport--chargement" /> : prochain ? (
            <>
              <Link to={`/candidatures?candidature=${prochain.id}`} className="prochain__personne">
                <Avatar nom={prochain.etudiant?.nom} taille={44} />
                <span>
                  <strong>{prochain.etudiant?.nom}</strong>
                  <small>{[prochain.etudiant?.filiere, prochain.etudiant?.niveau].filter(Boolean).join(' · ') || 'Étudiant'}</small>
                </span>
              </Link>
              <p className="passeport__texte">{prochain.offre?.titre} · {formaterRelatif(prochain.dateCandidature).toLowerCase()}</p>
              <div className="prochain__actions">
                <Bouton variante="secondaire" taille="sm" icone={X} onClick={() => changerStatut(prochain, 'REFUSE')}>Refuser</Bouton>
                <Bouton variante="succes" taille="sm" icone={Check} onClick={() => changerStatut(prochain, 'ACCEPTE')}>Accepter</Bouton>
              </div>
            </>
          ) : (
            <p className="passeport__texte">Aucune candidature en attente.</p>
          )}
        </aside>
      </section>

      <section className="indicateurs">
        <Indicateur libelle="Offres publiées" valeur={chOffres ? '–' : offres.length} icone={Briefcase} />
        <Indicateur libelle="Candidatures à traiter" valeur={chCand ? '–' : aTraiter.length} ton="attente" icone={Hourglass} />
        <Indicateur libelle="Candidats acceptés" valeur={chCand ? '–' : acceptees} ton="accepte" icone={UserCheck} />
      </section>

      <div className="colonnes">
        <section className="bloc bloc--nu">
          <header className="bloc__entete">
            <h2>Candidatures récentes</h2>
            <Link to="/candidatures" className="lien">Toutes les candidatures <ArrowRight size={14} /></Link>
          </header>
          {chCand ? <Chargement lignes={3} hauteur={48} /> : candidatures.length === 0 ? (
            <EtatVide icone={Inbox} titre="Aucune candidature reçue" texte="Elles s’afficheront ici dès qu’un étudiant postule." compact />
          ) : (
            <TableauDeparts candidatures={candidatures} vue="entreprise" />
          )}
        </section>

        <section className="bloc bloc--nu">
          <header className="bloc__entete">
            <h2>Mes offres</h2>
            <Link to="/offres" className="lien">Gérer <ArrowRight size={14} /></Link>
          </header>
          {chOffres ? <Chargement lignes={3} hauteur={60} /> : offres.length === 0 ? (
            <EtatVide icone={Briefcase} titre="Aucune offre publiée" compact
              action={<Bouton as={Link} to="/offres?publier=1" variante="secondaire" taille="sm" icone={Plus}>Publier</Bouton>} />
          ) : (
            <ul className="liste-vols">
              {offres.slice(0, 5).map((o) => {
                const liste = parOffre(o.idOffre)
                const attente = liste.filter((c) => c.statut === 'EN_ATTENTE').length
                return (
                  <li key={o.idOffre}>
                    <Link to={`/candidatures?offre=${o.idOffre}`} className="vol">
                      <span className="code-bloc">{codeEntreprise(o.entreprise?.nomEntreprise)}</span>
                      <span className="vol__texte">
                        <strong className="tronque">{o.titre}</strong>
                        <small>{liste.length} candidature{liste.length > 1 ? 's' : ''}</small>
                      </span>
                      {attente > 0 && <span className="compteur-pastille" title="À traiter">{attente}</span>}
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
