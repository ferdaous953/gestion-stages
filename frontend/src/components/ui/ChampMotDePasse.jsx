import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Champ from './Champ'

function ChampMotDePasse({ libelle = 'Mot de passe', aide, erreur, ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <Champ libelle={libelle} aide={aide} erreur={erreur}>
      {(id) => (
        <div className="input-groupe">
          <input id={id} className="input" type={visible ? 'text' : 'password'} {...props} />
          <button
            type="button"
            className="input-groupe__bouton"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      )}
    </Champ>
  )
}

export default ChampMotDePasse
