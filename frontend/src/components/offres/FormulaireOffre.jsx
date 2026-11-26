import { useState } from 'react'
import { offresApi } from '../../api/offres'
import { MODELE_DESCRIPTION } from '../../utils/constantes'
import Modale from '../ui/Modale'
import Champ from '../ui/Champ'
import Bouton from '../ui/Bouton'

// Entreprise : publier une offre, ou la modifier si `offre` est fourni.
// onEnregistree(offre) est appele apres l'enregistrement.
function FormulaireOffre({ offre, onFermer, onEnregistree }) {
  const modification = Boolean(offre)
  const [titre, setTitre] = useState(offre?.titre ?? '')
  const [description, setDescription] = useState(offre?.description ?? '')
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState(null)

  async function enregistrer(e) {
    e.preventDefault()
    setEnvoi(true)
    setErreur(null)
    try {
      const donnees = { titre: titre.trim(), description: description.trim() }
      const resultat = modification
        ? await offresApi.modifier(offre.idOffre, donnees)
        : await offresApi.creer(donnees)
      onEnregistree(resultat)
    } catch (err) {
      setErreur(err.message)
      setEnvoi(false)
    }
  }

  return (
    <Modale
      ouverte
      onFermer={onFermer}
      titre={modification ? "Modifier l'offre" : 'Publier une offre'}
      sousTitre={modification ? null : 'Elle sera immédiatement visible par les étudiants.'}
      largeur={620}
      pied={
        <>
          <Bouton variante="fantome" onClick={onFermer}>Annuler</Bouton>
          <Bouton type="submit" form="form-offre" chargement={envoi} disabled={!titre.trim()}>
            {modification ? 'Enregistrer' : 'Publier'}
          </Bouton>
        </>
      }
    >
      <form id="form-offre" className="formulaire" onSubmit={enregistrer}>
        <Champ libelle="Intitulé du poste" value={titre} onChange={(e) => setTitre(e.target.value)}
          placeholder="Ex. Stage PFE — Développeur web" maxLength={150} required />
        <Champ libelle="Description" type="textarea" rows={10} value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Missions, profil recherché, durée…"
          action={!description && (
            <button type="button" className="lien petit" onClick={() => setDescription(MODELE_DESCRIPTION)}>
              Utiliser un modèle
            </button>
          )} />
        {erreur && <p className="message-erreur" role="alert">{erreur}</p>}
      </form>
    </Modale>
  )
}

export default FormulaireOffre
