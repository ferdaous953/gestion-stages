import { useState } from 'react'
import { CircleAlert } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNotifier } from '../context/NotificationContext'
import { useProfil } from '../hooks/useProfil'
import { profilApi } from '../api/profil'
import { NIVEAUX, ROLES } from '../utils/constantes'
import { formaterDate } from '../utils/dates'
import EnTetePage from '../components/ui/EnTetePage'
import Champ from '../components/ui/Champ'
import Bouton from '../components/ui/Bouton'
import Chargement from '../components/ui/Chargement'
import MessageErreur from '../components/ui/MessageErreur'
import Avatar from '../components/ui/Avatar'

// Attributs du diagramme de classes : Etudiant (filiere, niveau, CV) / Entreprise (nomEntreprise, secteur, adresse)
function ProfilPage() {
  const { utilisateur, rafraichir } = useAuth()
  const notifier = useNotifier()
  const { profil, chargement, erreur, recharger } = useProfil()
  const [brouillon, setForm] = useState(null)
  const form = brouillon ?? profil
  const [envoi, setEnvoi] = useState(false)
  const [erreurEnvoi, setErreurEnvoi] = useState(null)
  const estEtudiant = utilisateur.role === ROLES.ETUDIANT

  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const modifie = form && profil && JSON.stringify(form) !== JSON.stringify(profil)

  const soumettre = async (e) => {
    e.preventDefault()
    setEnvoi(true)
    setErreurEnvoi(null)
    try {
      const maj = await profilApi.modifier(form)
      setForm(null)
      rafraichir({ nom: maj.nom })
      await recharger({ silencieux: true })
      notifier('Profil enregistré.')
    } catch (err) {
      setErreurEnvoi(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <div className="page page--etroite">
      <EnTetePage titre="Profil"
        description={estEtudiant
          ? 'Ces informations sont transmises aux entreprises avec chaque candidature.'
          : 'Ces informations apparaissent sur chacune de vos offres.'} />

      {erreur ? <MessageErreur message={erreur} onReessayer={recharger} /> : chargement || !form ? <Chargement lignes={3} /> : (
        <form className="carte pile" onSubmit={soumettre}>
          <div className="profil-entete">
            <Avatar nom={form.nom} taille={56} forme={estEtudiant ? 'rond' : 'carre'} />
            <div>
              <p className="profil-entete__nom">{form.nom}</p>
              <p className="texte-doux petit">{form.email} · Membre depuis {formaterDate(form.createdAt, { month: 'long', year: 'numeric' })}</p>
            </div>
          </div>

          <hr className="separateur" />

          {estEtudiant ? (
            <>
              <Champ libelle="Nom complet" name="nom" value={form.nom ?? ''} onChange={changer} required />
              <div className="grille-2">
                <Champ libelle="Filière" name="filiere" value={form.filiere ?? ''} onChange={changer} />
                <Champ libelle="Niveau" as="select" name="niveau" value={form.niveau ?? ''} onChange={changer}>
                  <option value="">Choisir…</option>
                  {NIVEAUX.map((n) => <option key={n} value={n}>{n}</option>)}
                </Champ>
              </div>
              <Champ libelle="Lien vers votre CV" name="cv" type="url" value={form.cv ?? ''} onChange={changer}
                placeholder="https://…" aide="Un lien public (Drive, site personnel…) consultable par les entreprises." />
            </>
          ) : (
            <>
              <Champ libelle="Nom du compte" name="nom" value={form.nom ?? ''} onChange={changer} required />
              <Champ libelle="Nom de l'entreprise" name="nomEntreprise" value={form.nomEntreprise ?? ''} onChange={changer} />
              <div className="grille-2">
                <Champ libelle="Secteur" name="secteur" value={form.secteur ?? ''} onChange={changer} />
                <Champ libelle="Adresse" name="adresse" value={form.adresse ?? ''} onChange={changer} />
              </div>
            </>
          )}

          {erreurEnvoi && (
            <p className="alerte alerte--erreur alerte--compacte" role="alert"><CircleAlert size={16} /> {erreurEnvoi}</p>
          )}

          <div className="actions-formulaire">
            {modifie && <Bouton variante="fantome" onClick={() => setForm(null)}>Annuler</Bouton>}
            <Bouton type="submit" chargement={envoi} disabled={!modifie}>Enregistrer</Bouton>
          </div>
        </form>
      )}
    </div>
  )
}

export default ProfilPage
