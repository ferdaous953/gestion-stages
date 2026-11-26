import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building2, GraduationCap } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { NIVEAUX, ROLES } from '../../utils/constantes'
import CadreAuth from '../../components/layout/CadreAuth'
import Champ from '../../components/ui/Champ'
import ChampMotDePasse from '../../components/ui/ChampMotDePasse'
import Bouton from '../../components/ui/Bouton'

const FORMULAIRE_VIDE = {
  role: ROLES.ETUDIANT,
  nom: '', email: '', motDePasse: '',
  filiere: '', niveau: '', cv: '', // etudiant
  secteur: '', adresse: '', // entreprise
}

// Cas d'utilisation « Creer un compte » (etudiant ou entreprise)
function InscriptionPage() {
  const { inscrire } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(FORMULAIRE_VIDE)
  const [erreur, setErreur] = useState(null)
  const [envoi, setEnvoi] = useState(false)

  const estEtudiant = form.role === ROLES.ETUDIANT
  const complet = form.nom.trim() && form.email.trim() && form.motDePasse.length >= 4

  // Un seul gestionnaire pour tous les champs : le name du champ = la cle dans form
  function changer(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function creerCompte(e) {
    e.preventDefault()
    setErreur(null)
    setEnvoi(true)
    const donnees = { nom: form.nom.trim(), email: form.email.trim(), motDePasse: form.motDePasse, role: form.role }
    if (estEtudiant) {
      Object.assign(donnees, { filiere: form.filiere, niveau: form.niveau, cv: form.cv })
    } else {
      Object.assign(donnees, { nomEntreprise: form.nom.trim(), secteur: form.secteur, adresse: form.adresse })
    }
    try {
      await inscrire(donnees)
      navigate('/tableau-de-bord')
    } catch (err) {
      setErreur(err.message) // ex. « Cet email est deja utilise. »
      setEnvoi(false)
    }
  }

  return (
    <CadreAuth>
      <h1 className="auth__titre">Créer un compte</h1>
      <p className="auth__sous-titre">Choisissez votre profil, cela prend moins d’une minute.</p>

      <form className="formulaire" onSubmit={creerCompte}>
        <div className="choix-role">
          <button type="button" className="choix-role__carte" aria-pressed={estEtudiant}
            onClick={() => setForm({ ...form, role: ROLES.ETUDIANT })}>
            <GraduationCap size={20} />
            <strong>Étudiant</strong>
            <span>Je cherche un stage ou une alternance</span>
          </button>
          <button type="button" className="choix-role__carte" aria-pressed={!estEtudiant}
            onClick={() => setForm({ ...form, role: ROLES.ENTREPRISE })}>
            <Building2 size={20} />
            <strong>Entreprise</strong>
            <span>Je publie des offres et recrute</span>
          </button>
        </div>

        <Champ libelle={estEtudiant ? 'Nom complet' : "Nom de l'entreprise"} name="nom"
          value={form.nom} onChange={changer} placeholder={estEtudiant ? 'Prénom Nom' : 'Raison sociale'} />

        {estEtudiant ? (
          <div className="grille-2">
            <Champ libelle="Filière" name="filiere" value={form.filiere} onChange={changer} placeholder="Génie logiciel" />
            <Champ libelle="Niveau" type="select" name="niveau" value={form.niveau} onChange={changer}>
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

        <Champ libelle="Adresse email" type="email" name="email" value={form.email} onChange={changer}
          placeholder="prenom.nom@exemple.tn" />
        <ChampMotDePasse name="motDePasse" autoComplete="new-password" value={form.motDePasse} onChange={changer}
          aide="4 caractères minimum" />

        {erreur && <p className="message-erreur" role="alert">{erreur}</p>}

        <Bouton type="submit" taille="lg" pleineLargeur chargement={envoi} disabled={!complet}>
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
