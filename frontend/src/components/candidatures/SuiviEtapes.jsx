import { Check, X } from 'lucide-react'
import { formaterDate } from '../../utils/dates'

// Envoyee -> En cours d'examen -> Decision
function SuiviEtapes({ candidature }) {
  const { statut, dateCandidature } = candidature
  const decide = statut !== 'EN_ATTENTE'

  const etapes = [
    { libelle: 'Candidature envoyée', detail: formaterDate(dateCandidature), etat: 'fait' },
    { libelle: "En cours d'examen", detail: decide ? 'Terminé' : "L'entreprise étudie votre dossier", etat: decide ? 'fait' : 'courant' },
    {
      libelle: statut === 'ACCEPTE' ? 'Candidature acceptée' : statut === 'REFUSE' ? 'Candidature refusée' : 'Réponse de l’entreprise',
      detail: statut === 'ACCEPTE' ? "L'entreprise va vous contacter" : statut === 'REFUSE' ? "D'autres offres vous attendent" : 'En attente',
      etat: statut === 'ACCEPTE' ? 'fait' : statut === 'REFUSE' ? 'refuse' : 'a-venir',
    },
  ]

  return (
    <ol className="etapes">
      {etapes.map((e) => (
        <li key={e.libelle} className={`etape etape--${e.etat}`}>
          <span className="etape__puce">
            {e.etat === 'fait' && <Check size={12} strokeWidth={3} />}
            {e.etat === 'refuse' && <X size={12} strokeWidth={3} />}
          </span>
          <div>
            <p className="etape__libelle">{e.libelle}</p>
            <p className="etape__detail">{e.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default SuiviEtapes
