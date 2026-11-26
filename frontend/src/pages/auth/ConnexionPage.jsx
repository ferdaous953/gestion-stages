import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import CadreAuth from '../../components/layout/CadreAuth'
import Champ from '../../components/ui/Champ'
import ChampMotDePasse from '../../components/ui/ChampMotDePasse'
import Bouton from '../../components/ui/Bouton'

// Cas d'utilisation « S'authentifier »
function ConnexionPage() {
  const { connecter } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState(null)
  const [envoi, setEnvoi] = useState(false)

  async function seConnecter(e) {
    e.preventDefault()
    setErreur(null)
    setEnvoi(true)
    try {
      await connecter(email.trim(), motDePasse)
      navigate('/tableau-de-bord')
    } catch (err) {
      setErreur(err.message) // ex. « Email ou mot de passe incorrect. »
      setEnvoi(false)
    }
  }

  return (
    <CadreAuth>
      <h1 className="auth__titre">Connexion</h1>
      <p className="auth__sous-titre">Accédez à votre espace étudiant ou entreprise.</p>

      <form className="formulaire" onSubmit={seConnecter}>
        <Champ libelle="Adresse email" type="email" name="email" autoComplete="email"
          placeholder="prenom.nom@exemple.tn" value={email} onChange={(e) => setEmail(e.target.value)} />
        <ChampMotDePasse name="motDePasse" autoComplete="current-password"
          value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />

        {erreur && <p className="message-erreur" role="alert">{erreur}</p>}

        <Bouton type="submit" taille="lg" pleineLargeur chargement={envoi} disabled={!email || !motDePasse}>
          Se connecter
        </Bouton>
      </form>

      <p className="auth__bascule">
        Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
      </p>
    </CadreAuth>
  )
}

export default ConnexionPage
