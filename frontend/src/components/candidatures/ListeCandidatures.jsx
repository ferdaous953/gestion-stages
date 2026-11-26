import { Link } from 'react-router-dom'
import { formaterDate } from '../../utils/dates'
import BadgeStatut from '../ui/BadgeStatut'

// Tableau court des dernieres candidatures (tableaux de bord).
// pourEntreprise : affiche le nom de l'etudiant au lieu de celui de l'entreprise
function ListeCandidatures({ candidatures, pourEntreprise = false, max = 5 }) {
  return (
    <table className="tableau">
      <thead>
        <tr>
          <th>Date</th>
          <th>{pourEntreprise ? 'Étudiant' : 'Entreprise'}</th>
          <th className="cacher-mobile">Offre</th>
          <th>Statut</th>
        </tr>
      </thead>
      <tbody>
        {candidatures.slice(0, max).map((c) => (
          <tr key={c.id}>
            <td>{formaterDate(c.dateCandidature, { day: '2-digit', month: '2-digit' })}</td>
            <td>
              <Link to="/candidatures" className="tableau__lien">
                {pourEntreprise ? c.etudiant?.nom : c.offre?.entreprise?.nomEntreprise}
              </Link>
            </td>
            <td className="cacher-mobile tronque">{c.offre?.titre}</td>
            <td><BadgeStatut statut={c.statut} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ListeCandidatures
