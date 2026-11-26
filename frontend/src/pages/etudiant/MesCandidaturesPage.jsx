import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, FileText, Search } from 'lucide-react'
import { useRequete } from '../../hooks/useRequete'
import { candidaturesApi } from '../../api/candidatures'
import { formaterDate } from '../../utils/dates'
import EnTetePage from '../../components/ui/EnTetePage'
import Onglets from '../../components/ui/Onglets'
import Chargement from '../../components/ui/Chargement'
import MessageErreur from '../../components/ui/MessageErreur'
import EtatVide from '../../components/ui/EtatVide'
import BadgeStatut from '../../components/ui/BadgeStatut'
import Bouton from '../../components/ui/Bouton'
import SuiviEtapes from '../../components/candidatures/SuiviEtapes'

// Etudiant : cas d'utilisation « Suivre les candidatures »
function MesCandidaturesPage() {
  const { donnees: candidatures, chargement, erreur, recharger } = useRequete(candidaturesApi.lister)
  const [filtre, setFiltre] = useState('TOUTES')
  const [ouverte, setOuverte] = useState(null) // id de la candidature depliee

  function nombre(statut) {
    return candidatures.filter((c) => c.statut === statut).length
  }

  const onglets = [
    { cle: 'TOUTES', libelle: 'Toutes', nombre: candidatures.length },
    { cle: 'EN_ATTENTE', libelle: 'En attente', nombre: nombre('EN_ATTENTE') },
    { cle: 'ACCEPTE', libelle: 'Acceptées', nombre: nombre('ACCEPTE') },
    { cle: 'REFUSE', libelle: 'Refusées', nombre: nombre('REFUSE') },
  ]

  const visibles = filtre === 'TOUTES' ? candidatures : candidatures.filter((c) => c.statut === filtre)

  if (chargement) return <Chargement />
  if (erreur) return <MessageErreur message={erreur} onReessayer={recharger} />

  return (
    <div className="page">
      <EnTetePage titre="Mes candidatures" description="Suivez l’avancement de chaque candidature." />

      {candidatures.length === 0 ? (
        <EtatVide icone={FileText} titre="Aucune candidature pour le moment"
          texte="Parcourez les offres et postulez en quelques secondes."
          action={<Bouton as={Link} to="/offres" icone={Search}>Voir les offres</Bouton>} />
      ) : (
        <>
          <Onglets options={onglets} valeur={filtre} onChange={setFiltre} />

          <ul className="liste">
            {visibles.map((c) => (
              <li key={c.id} className="carte carte-candidature">
                <button className="carte-candidature__entete" onClick={() => setOuverte(ouverte === c.id ? null : c.id)}>
                  <div>
                    <p className="carte-candidature__titre">{c.offre?.titre ?? 'Offre supprimée'}</p>
                    <p className="texte-doux petit">
                      {c.offre?.entreprise?.nomEntreprise} · envoyée le {formaterDate(c.dateCandidature)}
                    </p>
                  </div>
                  <BadgeStatut statut={c.statut} />
                  <ChevronDown size={18} className={ouverte === c.id ? 'retourne' : ''} />
                </button>

                {ouverte === c.id && (
                  <div className="carte-candidature__corps">
                    <div>
                      <h3 className="sous-titre">Avancement</h3>
                      <SuiviEtapes candidature={c} />
                    </div>
                    <div>
                      <h3 className="sous-titre">Lettre de motivation</h3>
                      <p className="lettre">{c.lettreMotivation}</p>
                      {c.offre && <Link to={`/offres/${c.offre.idOffre}`} className="lien">Revoir l’offre</Link>}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default MesCandidaturesPage
