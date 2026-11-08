import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, CircleAlert } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import CadreAuth from '../components/layout/CadreAuth'
import Champ from '../components/ui/Champ'
import ChampMotDePasse from '../components/ui/ChampMotDePasse'
import Bouton from '../components/ui/Bouton'

function ConnexionPage() {
  const { connecter } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', motDePasse: '' })
  const [erreur, setErreur] = useState(null)
  const [envoi, setEnvoi] = useState(false)

  const changer = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const seConnecter = async (email, motDePasse) => {
    setErreur(null)
    setEnvoi(true)
    try {
      await connecter(email, motDePasse)
      navigate(location.state?.depuis ?? '/tableau-de-bord', { replace: true })
    } catch (e) {
      setErreur(e.message)
      setEnvoi(false)
    }
  }

  const soumettre = (e) => {
    e.preventDefault()
    seConnecter(form.email, form.motDePasse)
  }

  return (
    <CadreAuth>
      <h1 className="auth__titre">Connexion</h1>
      <p className="auth__sous-titre">Accédez à votre espace étudiant ou entreprise.</p>

      <form className="pile" onSubmit={soumettre} noValidate>
        <Champ libelle="Adresse email" type="email" name="email" autoComplete="email"
          placeholder="prenom.nom@exemple.tn" value={form.email} onChange={changer} required />
        <ChampMotDePasse name="motDePasse" autoComplete="current-password"
          value={form.motDePasse} onChange={changer} required />

        {erreur && (
          <p className="alerte alerte--erreur alerte--compacte" role="alert">
            <CircleAlert size={16} /> {erreur}
          </p>
        )}

        <Bouton type="submit" taille="lg" pleineLargeur chargement={envoi} iconeFin={ArrowRight}
          disabled={!form.email || !form.motDePasse}>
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
