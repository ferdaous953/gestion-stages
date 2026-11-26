import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, Send } from 'lucide-react'
import { candidaturesApi } from '../../api/candidatures'
import { LETTRE_MIN } from '../../utils/constantes'
import Modale from '../ui/Modale'
import Champ from '../ui/Champ'
import Bouton from '../ui/Bouton'

// Cas d'utilisation « Postuler a une offre » (rapport, tableau 1) :
// 3. l'etudiant saisit sa lettre -> 4. le systeme enregistre la candidature « En attente » -> 5. confirmation
function PostulerModale({ offre, onFermer, onEnvoyee }) {
  const [lettre, setLettre] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState(null)
  const [envoyee, setEnvoyee] = useState(false)

  const longueur = lettre.trim().length
  const assezLongue = longueur >= LETTRE_MIN

  async function envoyer(e) {
    e.preventDefault()
    setEnvoi(true)
    setErreur(null)
    try {
      await candidaturesApi.postuler(offre.idOffre, lettre.trim())
      setEnvoyee(true)
      onEnvoyee()
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  // Etape 5 : confirmation
  if (envoyee) {
    return (
      <Modale ouverte onFermer={onFermer} titre="Candidature envoyée">
        <div className="confirmation">
          <CircleCheck size={40} className="confirmation__icone" />
          <p>
            <strong>{offre.entreprise?.nomEntreprise}</strong> a bien reçu votre candidature
            pour « {offre.titre} ». Son statut est « En attente » jusqu’à leur réponse.
          </p>
          <div className="confirmation__actions">
            <Bouton variante="secondaire" onClick={onFermer}>Voir d’autres offres</Bouton>
            <Bouton as={Link} to="/candidatures">Suivre mes candidatures</Bouton>
          </div>
        </div>
      </Modale>
    )
  }

  return (
    <Modale
      ouverte
      onFermer={onFermer}
      titre="Postuler"
      sousTitre={`${offre.titre} — ${offre.entreprise?.nomEntreprise ?? ''}`}
      largeur={620}
      pied={
        <>
          <Bouton variante="fantome" onClick={onFermer}>Annuler</Bouton>
          <Bouton type="submit" form="form-postuler" icone={Send} chargement={envoi} disabled={!assezLongue}>
            Envoyer ma candidature
          </Bouton>
        </>
      }
    >
      <form id="form-postuler" className="formulaire" onSubmit={envoyer}>
        <Champ
          libelle="Lettre de motivation"
          type="textarea"
          rows={9}
          value={lettre}
          onChange={(e) => setLettre(e.target.value)}
          placeholder="Présentez-vous et expliquez pourquoi cette offre vous intéresse."
          action={<span className={`compteur ${assezLongue ? 'compteur--ok' : ''}`}>{longueur} / {LETTRE_MIN}</span>}
          aide={`${LETTRE_MIN} caractères minimum. Votre profil (filière, niveau, CV) est joint automatiquement.`}
        />
        {erreur && <p className="message-erreur" role="alert">{erreur}</p>}
      </form>
    </Modale>
  )
}

export default PostulerModale
