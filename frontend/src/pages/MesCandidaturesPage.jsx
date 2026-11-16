import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, FileText, Search } from 'lucide-react'
import { useCandidatures } from '../hooks/useCandidatures'
import { formaterDate, formaterRelatif } from '../utils/dates'
import EnTetePage from '../components/ui/EnTetePage'
import Onglets from '../components/ui/Onglets'
import Chargement from '../components/ui/Chargement'
import MessageErreur from '../components/ui/MessageErreur'
import EtatVide from '../components/ui/EtatVide'
import BadgeStatut from '../components/ui/BadgeStatut'
import { codeEntreprise } from '../utils/format'
import Bouton from '../components/ui/Bouton'
import SuiviEtapes from '../components/candidatures/SuiviEtapes'

// Etudiant : « Suivre les candidatures »
function MesCandidaturesPage() {
  const { candidatures, chargement, erreur, recharger } = useCandidatures()
  const [filtre, setFiltre] = useState('TOUTES')
  const [ouverte, setOuverte] = useState(null)

  const compte = (s) => candidatures.filter((c) => c.statut === s).length
  const options = [
    { cle: 'TOUTES', libelle: 'Toutes', nombre: candidatures.length },
    { cle: 'EN_ATTENTE', libelle: 'En attente', nombre: compte('EN_ATTENTE') },
    { cle: 'ACCEPTE', libelle: 'Acceptées', nombre: compte('ACCEPTE') },
    { cle: 'REFUSE', libelle: 'Refusées', nombre: compte('REFUSE') },
  ]

  const visibles = useMemo(
    () => (filtre === 'TOUTES' ? candidatures : candidatures.filter((c) => c.statut === filtre)),
    [candidatures, filtre],
  )

  return (
    <div className="page">
      <EnTetePage titre="Mes candidatures" description="Suivez l’avancement de chaque candidature." />

      {!chargement && candidatures.length > 0 && (
        <Onglets label="Filtrer par statut" options={options} valeur={filtre} onChange={setFiltre} />
      )}

      {erreur ? (
        <MessageErreur message={erreur} onReessayer={recharger} />
      ) : chargement ? (
        <Chargement lignes={4} hauteur={76} />
      ) : candidatures.length === 0 ? (
        <EtatVide icone={FileText} titre="Aucune candidature pour le moment"
          texte="Parcourez les offres et postulez en quelques secondes."
          action={<Bouton as={Link} to="/offres" icone={Search}>Voir les offres</Bouton>} />
      ) : visibles.length === 0 ? (
        <EtatVide icone={FileText} titre="Aucune candidature dans cette catégorie" compact />
      ) : (
        <ul className="liste-cartes">
          {visibles.map((c) => {
            const estOuverte = ouverte === c.id
            return (
              <li key={c.id} className={`carte-cand ${estOuverte ? 'carte-cand--ouverte' : ''}`}>
                <button className="carte-cand__entete" onClick={() => setOuverte(estOuverte ? null : c.id)}
                  aria-expanded={estOuverte}>
                  <span className="code-bloc">{codeEntreprise(c.offre?.entreprise?.nomEntreprise)}</span>
                  <div className="carte-cand__texte">
                    <p className="carte-cand__titre">{c.offre?.titre ?? 'Offre supprimée'}</p>
                    <p className="carte-cand__meta">
                      {c.offre?.entreprise?.nomEntreprise} <span className="sep" /> Envoyée {formaterRelatif(c.dateCandidature).toLowerCase()}
                    </p>
                  </div>
                  <BadgeStatut statut={c.statut} />
                  <ChevronDown size={18} className="carte-cand__chevron" />
                </button>

                {estOuverte && (
                  <div className="carte-cand__corps">
                    <div>
                      <h3 className="sur-titre">Avancement</h3>
                      <SuiviEtapes candidature={c} />
                    </div>
                    <div>
                      <h3 className="sur-titre">Lettre de motivation · {formaterDate(c.dateCandidature)}</h3>
                      <p className="lettre">{c.lettreMotivation}</p>
                      {c.offre && (
                        <Link to={`/offres/${c.offre.idOffre}`} className="lien">Revoir l’offre</Link>
                      )}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default MesCandidaturesPage
