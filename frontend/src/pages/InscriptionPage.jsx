import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Building2, Check, CircleAlert, GraduationCap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { NIVEAUX, ROLES } from '../utils/constantes'
import CadreAuth from '../components/layout/CadreAuth'
import Champ from '../components/ui/Champ'
import ChampMotDePasse from '../components/ui/ChampMotDePasse'
import Bouton from '../components/ui/Bouton'

const TYPES = [
  { role: ROLES.ETUDIANT, titre: 'Étudiant', texte: 'Je cherche un stage ou une alternance', icone: GraduationCap },
  { role: ROLES.ENTREPRISE, titre: 'Entreprise', texte: 'Je publie des offres et recrute', icone: Building2 },
]

const VIDE = {
  role: ROLES.ETUDIANT, nom: '', email: '', motDePasse: '',
  filiere: '', niveau: '', cv: '',
  secteur: '', adresse: '',
}

function InscriptionPage() {
  const { inscrire } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(VIDE)
  const [erreur, setErreur] = useState(null)
  const [envoi, setEnvoi] = useState(false)

  const estEtudiant = form.role === ROLES.ETUDIANT
  const changer = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const motDePasseCourt = form.motDePasse.length > 0 && form.motDePasse.length < 4

  const soumettre = async (e) => {
    e.preventDefault()
    setErreur(null)
    setEnvoi(true)
    try {
      const commun = { nom: form.nom.trim(), email: form.email.trim(), motDePasse: form.motDePasse, role: form.role }
      await inscrire(estEtudiant
        ? { ...commun, filiere: form.filiere, niveau: form.niveau, cv: form.cv }
        : { ...commun, nomEntreprise: form.nom.trim(), secteur: form.secteur, adresse: form.adresse })
      navigate('/tableau-de-bord', { replace: true })
    } catch (e) {
      setErreur(e.message)
      setEnvoi(false)
    }
  }

  const complet = form.nom.trim() && form.email.trim() && form.motDePasse.length >= 4

  return (
    <CadreAuth>
      <h1 className="auth__titre">Créer un compte</h1>
      <p className="auth__sous-titre">Choisissez votre profil, cela prend moins d’une minute.</p>

      <form className="pile" onSubmit={soumettre} noValidate>
        <div className="choix-role" role="radiogroup" aria-label="Type de compte">
          {TYPES.map(({ role, titre, texte, icone: Icone }) => {
            const actif = form.role === role
            return (
              <button key={role} type="button" role="radio" aria-checked={actif}
                className="choix-role__carte" onClick={() => setForm((f) => ({ ...f, role }))}>
                <span className="choix-role__icone"><Icone size={18} strokeWidth={1.8} /></span>
                <span className="choix-role__titre">{titre}</span>
                <span className="choix-role__texte">{texte}</span>
                {actif && <span className="choix-role__coche"><Check size={12} strokeWidth={3} /></span>}
              </button>
            )
          })}
        </div>

        <Champ libelle={estEtudiant ? 'Nom complet' : "Nom de l'entreprise"} name="nom"
          autoComplete={estEtudiant ? 'name' : 'organization'} value={form.nom} onChange={changer}
          placeholder={estEtudiant ? 'Prénom Nom' : 'Raison sociale'} required />

        {estEtudiant ? (
          <div className="grille-2">
            <Champ libelle="Filière" name="filiere" value={form.filiere} onChange={changer} placeholder="Génie logiciel" />
            <Champ libelle="Niveau" as="select" name="niveau" value={form.niveau} onChange={changer}>
              <option value="">Choisir…</option>
              {NIVEAUX.map((n) => <option key={n} value={n}>{n}</option>)}
            </Champ>
          </div>
        ) : (
          <div className="grille-2">
            <Champ libelle="Secteur" name="secteur" value={form.secteur} onChange={changer} placeholder="Logiciel, Industrie…" />
            <Champ libelle="Adresse" name="adresse" value={form.adresse} onChange={changer} placeholder="Ville" />
          </div>
        )}

        <Champ libelle="Adresse email" type="email" name="email" autoComplete="email"
          value={form.email} onChange={changer} placeholder="prenom.nom@exemple.tn" required />
        <ChampMotDePasse name="motDePasse" autoComplete="new-password" value={form.motDePasse}
          onChange={changer} aide="4 caractères minimum" erreur={motDePasseCourt ? '4 caractères minimum' : null} />

        {erreur && (
          <p className="alerte alerte--erreur alerte--compacte" role="alert">
            <CircleAlert size={16} /> {erreur}
          </p>
        )}

        <Bouton type="submit" taille="lg" pleineLargeur chargement={envoi} iconeFin={ArrowRight} disabled={!complet}>
          Créer mon compte
        </Bouton>
      </form>

      <p className="auth__bascule">
        Déjà inscrit ? <Link to="/connexion">Se connecter</Link>
      </p>
    </CadreAuth>
  )
}

export default InscriptionPage
