import { CircleAlert } from 'lucide-react'
import Bouton from './Bouton'

// Affiche une erreur de chargement avec un bouton « Réessayer »
function MessageErreur({ message, onReessayer }) {
  return (
    <div className="alerte" role="alert">
      <CircleAlert size={18} />
      <p><strong>Impossible de charger les données.</strong> {message}</p>
      {onReessayer && <Bouton variante="secondaire" taille="sm" onClick={onReessayer}>Réessayer</Bouton>}
    </div>
  )
}

export default MessageErreur
