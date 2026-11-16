import { Check, X } from 'lucide-react'
import { formaterDate } from '../../utils/dates'

// Ligne de metro : Envoyee -> En cours d'examen -> Decision
function SuiviEtapes({ candidature }) {
  const { statut, dateCandidature } = candidature
  const decide = statut !== 'EN_ATTENTE'

  const stations = [
    { nom: 'Envoyée', detail: formaterDate(dateCandidature), etat: 'fait' },
    { nom: "En cours d'examen", detail: decide ? 'Terminé' : "L'entreprise étudie votre dossier", etat: decide ? 'fait' : 'courant' },
    {
      nom: statut === 'ACCEPTE' ? 'Acceptée' : statut === 'REFUSE' ? 'Refusée' : 'Réponse',
      detail: statut === 'ACCEPTE' ? "L'entreprise va vous contacter" : statut === 'REFUSE' ? "D'autres offres vous attendent" : 'Prochain arrêt',
      etat: statut === 'ACCEPTE' ? 'fait' : statut === 'REFUSE' ? 'refuse' : 'a-venir',
    },
  ]

  return (
    <ol className={`metro ${decide ? 'metro--terminee' : ''}`}>
      {stations.map((s) => (
        <li key={s.nom} className={`station station--${s.etat}`}>
          <span className="station__point">
            {s.etat === 'fait' && <Check size={11} strokeWidth={3.5} />}
            {s.etat === 'refuse' && <X size={11} strokeWidth={3.5} />}
          </span>
          <div>
            <p className="station__nom">{s.nom}</p>
            <p className="station__detail">{s.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default SuiviEtapes
