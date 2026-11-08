import { CircleAlert, RotateCw } from 'lucide-react'
import Bouton from './Bouton'

function MessageErreur({ message, onReessayer }) {
  return (
    <div className="alerte alerte--erreur" role="alert">
      <CircleAlert size={18} />
      <div className="alerte__texte">
        <strong>Impossible de charger les données.</strong>
        <span>{message}</span>
      </div>
      {onReessayer && (
        <Bouton variante="secondaire" taille="sm" icone={RotateCw} onClick={() => onReessayer()}>
          Réessayer
        </Bouton>
      )}
    </div>
  )
}

export default MessageErreur
