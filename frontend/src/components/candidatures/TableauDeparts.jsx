import { Link } from 'react-router-dom'
import { formaterDate } from '../../utils/dates'
import { codeEntreprise } from '../../utils/format'

const LIBELLES = { EN_ATTENTE: 'En attente', ACCEPTE: 'Acceptée', REFUSE: 'Refusée' }


// Tableau des departs jaune (facon affiche de gare) — les statuts arrivent en « volets »
// vue : etudiant (destination = entreprise) | entreprise (passager = etudiant)
function TableauDeparts({ candidatures, vue = 'etudiant', lien = '/candidatures', max = 6 }) {
  const lignes = candidatures.slice(0, max)
  return (
    <div className="departs">
      <div className="departs__entete" aria-hidden="true">
        <span>Date</span>
        <span>{vue === 'etudiant' ? 'Destination' : 'Passager'}</span>
        <span className="departs__col-poste">Poste</span>
        <span>Statut</span>
      </div>
      <ul>
        {lignes.map((c, i) => (
          <li key={c.id}>
            <Link to={vue === 'etudiant' ? lien : `${lien}?candidature=${c.id}`} className="departs__ligne"
              style={{ '--i': i }}>
              <span className="departs__date">{formaterDate(c.dateCandidature, { day: '2-digit', month: '2-digit' })}</span>
              <span className="departs__dest">
                {vue === 'etudiant'
                  ? <><b>{codeEntreprise(c.offre?.entreprise?.nomEntreprise)}</b> {c.offre?.entreprise?.nomEntreprise}</>
                  : c.etudiant?.nom}
              </span>
              <span className="departs__col-poste">{c.offre?.titre}</span>
              <span className={`departs__statut departs__statut--${c.statut}`}>{LIBELLES[c.statut]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TableauDeparts
