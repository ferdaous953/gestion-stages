import { STATUTS } from '../../utils/constantes'

// Pastille de couleur : En attente (orange), Acceptée (vert), Refusée (rouge)
function BadgeStatut({ statut }) {
  const s = STATUTS[statut] ?? STATUTS.EN_ATTENTE
  return <span className={`badge badge--${s.couleur}`}>{s.libelle}</span>
}

export default BadgeStatut
