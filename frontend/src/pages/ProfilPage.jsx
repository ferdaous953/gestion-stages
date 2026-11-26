import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNotifier } from '../context/NotificationContext'
import { useRequete } from '../hooks/useRequete'
import { profilApi } from '../api/profil'
import { NIVEAUX, ROLES } from '../utils/constantes'
import { formaterDate } from '../utils/dates'
import EnTetePage from '../components/ui/EnTetePage'
import Champ from '../components/ui/Champ'
import Bouton from '../components/ui/Bouton'
import Chargement from '../components/ui/Chargement'
import MessageErreur from '../components/ui/MessageErreur'
import Avatar from '../components/ui/Avatar'

// Profil de l'utilisateur connecte.
// Etudiant : filiere, niveau, CV. Entreprise : nom de l'entreprise, secteur, adresse (diagramme de classes).
function ProfilPage() {
  const { utilisateur, mettreAJour } = useAuth()
  const notifier = useNotifier()
  const { donnees: profil, chargement, erreur, recharger } = useRequete(profilApi.obtenir, null)
  const [form, setForm] = useState(null)
  const [envoi, setEnvoi] = useState(false)
  const estEtudiant = utilisateur.role === ROLES.ETUDIANT

  // Quand le profil est charge, on remplit le formulaire avec ses valeurs
  useEffect(() => {
    if (profil) setForm(profil)
  }, [profil])

  function changer(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function enregistrer(e) {
    e.preventDefault()
    setEnvoi(true)
    try {
      const resultat = await profilApi.modifier(form)
      mettreAJour({ nom: resultat.nom })
      notifier('Profil enregistré.')
    } catch (err) {
      notifier(err.message, 'erreur')
    } finally {
      setEnvoi(false)
    }
  }

  if (erreur) return <MessageErreur message={erreur} onReessayer={recharger} />
  if (chargement || !form) return <Chargement />

  return (
    <div className="page page--etroite">
      <EnTetePage titre="Profil"
        description={estEtudiant
          ? 'Ces informations sont transmises aux entreprises avec chaque candidature.'
          : 'Ces informations apparaissent sur chacune de vos offres.'} />

      <form className="carte formulaire" onSubmit={enregistrer}>
        <div className="profil-entete">
          <Avatar nom={form.nom} taille={56} />
          <div>
            <p className="profil-entete__nom">{form.nom}</p>
            <p className="texte-doux petit">{form.email} · Membre depuis {formaterDate(form.createdAt)}</p>
          </div>
        </div>

        <Champ libelle={estEtudiant ? 'Nom complet' : 'Nom du compte'} name="nom" value={form.nom ?? ''} onChange={changer} required />

        {estEtudiant ? (
          <>
            <div className="grille-2">
              <Champ libelle="Filière" name="filiere" value={form.filiere ?? ''} onChange={changer} />
              <Champ libelle="Niveau" type="select" name="niveau" value={form.niveau ?? ''} onChange={changer}>
                <option value="">Choisir…</option>
                {NIVEAUX.map((n) => <option key={n} value={n}>{n}</option>)}
              </Champ>
            </div>
            <Champ libelle="Lien vers votre CV" type="url" name="cv" value={form.cv ?? ''} onChange={changer}
              placeholder="https://…" aide="Un lien public (Drive, site personnel…) consultable par les entreprises." />
          </>
        ) : (
          <>
            <Champ libelle="Nom de l'entreprise" name="nomEntreprise" value={form.nomEntreprise ?? ''} onChange={changer} />
            <div className="grille-2">
              <Champ libelle="Secteur" name="secteur" value={form.secteur ?? ''} onChange={changer} />
              <Champ libelle="Adresse" name="adresse" value={form.adresse ?? ''} onChange={changer} />
            </div>
          </>
        )}

        <div className="boutons boutons--droite">
          <Bouton type="submit" chargement={envoi}>Enregistrer</Bouton>
        </div>
      </form>
    </div>
  )
}

export default ProfilPage
