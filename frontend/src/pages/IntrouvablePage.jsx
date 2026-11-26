import { Link } from 'react-router-dom'
import Bouton from '../components/ui/Bouton'

function IntrouvablePage() {
  return (
    <div className="introuvable">
      <p className="introuvable__code">404</p>
      <h1>Cette page n’existe pas.</h1>
      <Bouton as={Link} to="/" variante="secondaire">Retour à l’accueil</Bouton>
    </div>
  )
}

export default IntrouvablePage
