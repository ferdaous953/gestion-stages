import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { profilApi } from '../../api/profil'
import { useRequete } from '../../hooks/useRequete'

const CHAMPS = [
  ['filiere', 'Filière'],
  ['niveau', 'Niveau'],
  ['cv', 'Lien vers le CV'],
]

// Etudiant : encourage a completer son profil (il est joint a chaque candidature)
function ProgressionProfil() {
  const { donnees: profil, chargement } = useRequete(profilApi.obtenir, null)
  if (chargement || !profil) return <aside className="carte progression" />

  const remplis = CHAMPS.filter(([cle]) => profil[cle]).length
  const pourcentage = Math.round((remplis / CHAMPS.length) * 100)

  return (
    <aside className="carte progression">
      <div className="progression__haut">
        <span>Profil complété</span>
        <strong>{pourcentage}%</strong>
      </div>
      <div className="jauge"><span style={{ width: `${pourcentage}%` }} /></div>
      <ul className="progression__liste">
        {CHAMPS.map(([cle, libelle]) => (
          <li key={cle} className={profil[cle] ? 'fait' : ''}>
            <span className="case">{profil[cle] && <Check size={12} />}</span>
            {libelle}
          </li>
        ))}
      </ul>
      {pourcentage < 100 && <Link to="/profil" className="lien">Compléter mon profil</Link>}
    </aside>
  )
}

export default ProgressionProfil
