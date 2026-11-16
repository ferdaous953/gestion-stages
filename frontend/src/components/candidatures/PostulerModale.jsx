import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, Send } from 'lucide-react'
import { candidaturesApi } from '../../api/candidatures'
import { useAuth } from '../../context/AuthContext'
import { useCelebrer } from '../../context/NotificationContext'
import { LETTRE_MIN } from '../../utils/constantes'
import { codeEntreprise } from '../../utils/format'
import Modale from '../ui/Modale'
import Champ from '../ui/Champ'
import Bouton from '../ui/Bouton'
import CarteEmbarquement from './CarteEmbarquement'

// Cas d'utilisation « Postuler a une offre »
// 3. saisie de la lettre -> 4. enregistrement (EN_ATTENTE) -> 5. confirmation (carte d'embarquement)
function PostulerModale({ offre, ouverte, onFermer, onSucces }) {
  const { utilisateur } = useAuth()
  const celebrer = useCelebrer()
  const [lettre, setLettre] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState(null)
  const [confirmee, setConfirmee] = useState(null)

  if (!offre) return null

  const longueur = lettre.trim().length
  const progression = Math.min(100, Math.round((longueur / LETTRE_MIN) * 100))
  const suffisante = longueur >= LETTRE_MIN

  const envoyer = async (e) => {
    e.preventDefault()
    setEnvoi(true)
    setErreur(null)
    try {
      const c = await candidaturesApi.postuler(offre.idOffre, lettre.trim())
      setConfirmee(c)
      celebrer()
      onSucces?.(c)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  if (confirmee) {
    return (
      <Modale ouverte={ouverte} onFermer={onFermer} largeur={560}>
        <div className="confirmation">
                    <h2>Candidature envoyée</h2>
          <p>{offre.entreprise?.nomEntreprise} a reçu votre candidature. Elle reste « En attente » jusqu’à leur réponse.</p>
          <CarteEmbarquement candidature={{ ...confirmee, offre: confirmee.offre ?? offre }} passager={utilisateur.nom} />
          <div className="confirmation__actions">
            <Bouton variante="secondaire" onClick={onFermer}>Voir d’autres offres</Bouton>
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
      sousTitre="Rédigez votre lettre de motivation."
      largeur={620}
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
        <span className="code-bloc">{codeEntreprise(offre.entreprise?.nomEntreprise)}</span>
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
              {suffisante ? `${longueur} caractères` : `${longueur} / ${LETTRE_MIN}`}
            </span>
          }
          aide="Votre profil (filière, niveau, CV) est joint automatiquement."
        />
        <div className={`jauge ${suffisante ? 'jauge--ok' : ''}`} aria-hidden="true">
          <span style={{ width: `${progression}%` }} />
        </div>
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
