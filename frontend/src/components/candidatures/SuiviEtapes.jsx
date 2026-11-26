import { Check, X } from 'lucide-react'
import { formaterDate } from '../../utils/dates'

// Les 3 etapes d'une candidature : Envoyée -> En cours d'examen -> Réponse
function SuiviEtapes({ candidature }) {
  const { statut, dateCandidature } = candidature
  const repondu = statut !== 'EN_ATTENTE'

  let reponse = { nom: 'Réponse', detail: 'En attente de l’entreprise', etat: 'a-venir' }
  if (statut === 'ACCEPTE') reponse = { nom: 'Acceptée', detail: 'L’entreprise va vous contacter', etat: 'fait' }
  if (statut === 'REFUSE') reponse = { nom: 'Refusée', detail: 'D’autres offres vous attendent', etat: 'refuse' }

  const etapes = [
    { nom: 'Envoyée', detail: formaterDate(dateCandidature), etat: 'fait' },
    { nom: 'En cours d’examen', detail: repondu ? 'Terminé' : 'L’entreprise étudie votre dossier', etat: repondu ? 'fait' : 'en-cours' },
    reponse,
  ]

  return (
    <ol className="etapes">
      {etapes.map((e) => (
        <li key={e.nom} className={`etape etape--${e.etat}`}>
          <span className="etape__point">
            {e.etat === 'fait' && <Check size={12} />}
            {e.etat === 'refuse' && <X size={12} />}
          </span>
          <div>
            <p className="etape__nom">{e.nom}</p>
            <p className="etape__detail">{e.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default SuiviEtapes
