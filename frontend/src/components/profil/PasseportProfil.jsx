import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { useProfil } from '../../hooks/useProfil'

const CHAMPS = [
  ['filiere', 'Filière'],
  ['niveau', 'Niveau'],
  ['cv', 'Lien vers le CV'],
]

// Encourage l'etudiant a completer son profil : il est joint a chaque candidature
function PasseportProfil() {
  const { profil, chargement } = useProfil()
  if (chargement || !profil) return <div className="passeport passeport--chargement" />

  const faits = CHAMPS.filter(([cle]) => profil[cle]).length
  const pourcentage = Math.round((faits / CHAMPS.length) * 100)
  const complet = faits === CHAMPS.length

  return (
    <aside className={`passeport ${complet ? 'passeport--complet' : ''}`}>
      <div className="passeport__haut">
        <span className="passeport__titre">Profil complété</span>
        <span className="passeport__pourcent">{pourcentage}%</span>
      </div>
      <div className="jauge jauge--epaisse" aria-hidden="true"><span style={{ width: `${pourcentage}%` }} /></div>
      <ul className="passeport__liste">
        {CHAMPS.map(([cle, libelle]) => (
          <li key={cle} className={profil[cle] ? 'fait' : ''}>
            <span className="passeport__case">{profil[cle] && <Check size={12} strokeWidth={3} />}</span>
            {libelle}
          </li>
        ))}
      </ul>
      <p className="passeport__texte">
        {complet ? 'Profil complet : les entreprises voient tout votre parcours.' : 'Un profil complet rassure les entreprises.'}
      </p>
      {!complet && <Link to="/profil" className="lien">Compléter mon profil <ArrowRight size={14} /></Link>}
    </aside>
  )
}

export default PasseportProfil
