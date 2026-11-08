import { useState } from 'react'
import { CircleAlert } from 'lucide-react'
import { offresApi } from '../../api/offres'
import Modale from '../ui/Modale'
import Champ from '../ui/Champ'
import Bouton from '../ui/Bouton'

// Entreprise : « Publier une offre » (creation) ou modification si `offre` est fourni
function OffreFormModale({ ouverte, offre, onFermer, onEnregistree }) {
  const [form, setForm] = useState({ titre: offre?.titre ?? '', description: offre?.description ?? '' })
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState(null)
  const edition = Boolean(offre)

  const changer = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const soumettre = async (e) => {
    e.preventDefault()
    setEnvoi(true)
    setErreur(null)
    try {
      const donnees = { titre: form.titre.trim(), description: form.description.trim() }
      const resultat = edition
        ? await offresApi.modifier(offre.idOffre, donnees)
        : await offresApi.creer(donnees)
      onEnregistree(resultat, edition)
      onFermer()
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <Modale
      ouverte={ouverte}
      onFermer={onFermer}
      titre={edition ? "Modifier l'offre" : 'Publier une offre'}
      sousTitre={edition ? null : 'Elle sera immédiatement visible par les étudiants.'}
      largeur={620}
      pied={
        <>
          <Bouton variante="fantome" onClick={onFermer}>Annuler</Bouton>
          <Bouton type="submit" form="form-offre" chargement={envoi} disabled={!form.titre.trim()}>
            {edition ? 'Enregistrer' : 'Publier'}
          </Bouton>
        </>
      }
    >
      <form id="form-offre" className="pile" onSubmit={soumettre}>
        <Champ libelle="Intitulé du poste" name="titre" value={form.titre} onChange={changer}
          placeholder="Ex. Stage PFE — Développeur web" maxLength={150} required />
        <Champ libelle="Description" name="description" multiligne rows={10} value={form.description}
          onChange={changer}
          placeholder={'Missions, profil recherché, durée, rythme d’alternance…\n\nSéparez les paragraphes par une ligne vide.'} />
        {erreur && (
          <p className="alerte alerte--erreur alerte--compacte" role="alert">
            <CircleAlert size={16} /> {erreur}
          </p>
        )}
      </form>
    </Modale>
  )
}

export default OffreFormModale
