import { useState } from 'react'
import { Check, ExternalLink, GraduationCap, Mail, RotateCcw, X } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import Modale from '../ui/Modale'
import Avatar from '../ui/Avatar'
import Bouton from '../ui/Bouton'
import BadgeStatut from '../ui/BadgeStatut'
import Tampon from '../ui/Tampon'

// Entreprise : detail d'une candidature recue + decision (« Gerer les candidatures »)
function CandidaturePanneau({ candidature, onFermer, onChangerStatut }) {
  const [enCours, setEnCours] = useState(null)
  if (!candidature) return null
  const { etudiant: et = {}, offre, statut } = candidature

  const decider = async (nouveau) => {
    setEnCours(nouveau)
    try {
      await onChangerStatut(candidature, nouveau)
    } finally {
      setEnCours(null)
    }
  }

  const cvValide = et.cv && /^https?:\/\//.test(et.cv)

  return (
    <Modale
      ouverte
      position="droite"
      onFermer={onFermer}
      titre="Candidature"
      sousTitre={offre?.titre}
      pied={
        statut === 'EN_ATTENTE' ? (
          <>
            <Bouton variante="secondaire" icone={X} chargement={enCours === 'REFUSE'} disabled={!!enCours}
              onClick={() => decider('REFUSE')}>Refuser</Bouton>
            <Bouton variante="succes" icone={Check} chargement={enCours === 'ACCEPTE'} disabled={!!enCours}
              onClick={() => decider('ACCEPTE')}>Accepter</Bouton>
          </>
        ) : (
          <>
            <BadgeStatut statut={statut} />
            <Bouton variante="fantome" icone={RotateCcw} chargement={enCours === 'EN_ATTENTE'}
              onClick={() => decider('EN_ATTENTE')}>Remettre en attente</Bouton>
          </>
        )
      }
    >
      <div className="profil-cand">
        <Avatar nom={et.nom} taille={56} />
        <div>
          <p className="profil-cand__nom">{et.nom}</p>
          <p className="profil-cand__sous">
            <GraduationCap size={15} /> {[et.filiere, et.niveau].filter(Boolean).join(' · ') || 'Filière non renseignée'}
          </p>
        </div>
        <Tampon statut={statut} date={formaterDate(candidature.dateCandidature, { day: '2-digit', month: 'short' })} />
      </div>

      <div className="profil-cand__liens">
        <a className="btn btn--secondaire btn--sm" href={`mailto:${et.email}`}><Mail size={15} /><span>{et.email}</span></a>
        {cvValide ? (
          <a className="btn btn--secondaire btn--sm" href={et.cv} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /><span>Voir le CV</span>
          </a>
        ) : (
          <span className="texte-doux petit">CV non fourni</span>
        )}
      </div>

      <dl className="faits faits--pile">
        <div><dt>Offre</dt><dd>{offre?.titre}</dd></div>
        <div><dt>Reçue le</dt><dd>{formaterDate(candidature.dateCandidature, { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>
      </dl>

      <section>
        <h3 className="sur-titre">Lettre de motivation</h3>
        <p className="lettre">{candidature.lettreMotivation}</p>
      </section>
    </Modale>
  )
}

export default CandidaturePanneau
