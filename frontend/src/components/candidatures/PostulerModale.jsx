import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, CircleCheck, Send } from 'lucide-react'
import { candidaturesApi } from '../../api/candidatures'
import { LETTRE_MIN } from '../../utils/constantes'
import Modale from '../ui/Modale'
import Champ from '../ui/Champ'
import Bouton from '../ui/Bouton'
import BadgeStatut from '../ui/BadgeStatut'
import Avatar from '../ui/Avatar'

// Cas d'utilisation « Postuler a une offre »
// 3. saisie de la lettre -> 4. enregistrement (EN_ATTENTE) -> 5. confirmation
function PostulerModale({ offre, ouverte, onFermer, onSucces }) {
  const [lettre, setLettre] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState(null)
  const [confirmee, setConfirmee] = useState(null)

  if (!offre) return null

  const longueur = lettre.trim().length
  const suffisante = longueur >= LETTRE_MIN

  const envoyer = async (e) => {
    e.preventDefault()
    setEnvoi(true)
    setErreur(null)
    try {
      const c = await candidaturesApi.postuler(offre.idOffre, lettre.trim())
      setConfirmee(c)
      onSucces?.(c)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  if (confirmee) {
    return (
      <Modale ouverte={ouverte} onFermer={onFermer} largeur={460}>
        <div className="confirmation">
          <div className="confirmation__icone"><CircleCheck size={28} strokeWidth={1.8} /></div>
          <h2>Candidature envoyée</h2>
          <p>
            Votre candidature pour <strong>{offre.titre}</strong> a bien été enregistrée.
            Vous serez fixé(e) dès que {offre.entreprise?.nomEntreprise} l’aura examinée.
          </p>
          <BadgeStatut statut={confirmee.statut} />
          <div className="confirmation__actions">
            <Bouton variante="secondaire" onClick={onFermer}>Continuer</Bouton>
            <Bouton as={Link} to="/candidatures" onClick={onFermer}>Suivre mes candidatures</Bouton>
          </div>
        </div>
      </Modale>
    )
  }

  return (
    <Modale
      ouverte={ouverte}
      onFermer={onFermer}
      titre="Postuler"
      largeur={600}
      pied={
        <>
          <Bouton variante="fantome" onClick={onFermer}>Annuler</Bouton>
          <Bouton type="submit" form="form-postuler" icone={Send} chargement={envoi} disabled={!suffisante}>
            Envoyer ma candidature
          </Bouton>
        </>
      }
    >
      <div className="recap-offre">
        <Avatar nom={offre.entreprise?.nomEntreprise} taille={40} forme="carre" />
        <div>
          <p className="recap-offre__titre">{offre.titre}</p>
          <p className="recap-offre__entreprise">{offre.entreprise?.nomEntreprise}</p>
        </div>
      </div>

      <form id="form-postuler" className="pile" onSubmit={envoyer}>
        <Champ
          libelle="Lettre de motivation"
          multiligne
          rows={9}
          value={lettre}
          onChange={(e) => setLettre(e.target.value)}
          placeholder={"Madame, Monsieur,\n\nPrésentez-vous en quelques lignes et expliquez pourquoi cette offre vous intéresse."}
          compteur={
            <span className={`compteur ${suffisante ? 'compteur--ok' : ''}`}>
              {suffisante ? `${longueur} caractères` : `${longueur} / ${LETTRE_MIN} min.`}
            </span>
          }
          aide="Votre profil (filière, niveau, CV) est joint automatiquement."
        />
        {erreur && (
          <p className="alerte alerte--erreur alerte--compacte" role="alert">
            <CircleAlert size={16} /> {erreur}
          </p>
        )}
      </form>
    </Modale>
  )
}

export default PostulerModale
