import { STATUTS } from '../../utils/constantes'

function BadgeStatut({ statut }) {
  const s = STATUTS[statut] ?? STATUTS.EN_ATTENTE
  return (
    <span className={`badge badge--${s.ton}`}>
      <span className="badge__point" aria-hidden="true" />
      {s.libelle}
    </span>
  )
}

export default BadgeStatut
