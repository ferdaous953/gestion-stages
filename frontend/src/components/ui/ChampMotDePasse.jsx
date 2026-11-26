import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

// Champ mot de passe avec un bouton pour afficher / masquer la saisie
function ChampMotDePasse({ aide, erreur, ...props }) {
  const id = useId()
  const [visible, setVisible] = useState(false)

  return (
    <div className={`champ ${erreur ? 'champ--erreur' : ''}`}>
      <label htmlFor={id} className="champ__libelle">Mot de passe</label>
      <div className="mot-de-passe">
        <input id={id} className="input" type={visible ? 'text' : 'password'} {...props} />
        <button type="button" className="mot-de-passe__bouton" onClick={() => setVisible(!visible)}
          aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {(erreur || aide) && <p className="champ__aide">{erreur || aide}</p>}
    </div>
  )
}

export default ChampMotDePasse
