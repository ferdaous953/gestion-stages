import { Check, ExternalLink, Mail, RotateCcw, X } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import Modale from '../ui/Modale'
import Avatar from '../ui/Avatar'
import Bouton from '../ui/Bouton'
import BadgeStatut from '../ui/BadgeStatut'

// Entreprise : detail d'une candidature recue + decision (cas « Gerer les candidatures »)
function DetailCandidature({ candidature, onFermer, onChangerStatut }) {
  const etudiant = candidature.etudiant ?? {}
  const enAttente = candidature.statut === 'EN_ATTENTE'

  return (
    <Modale
      ouverte
      onFermer={onFermer}
      titre="Candidature"
      sousTitre={candidature.offre?.titre}
      largeur={600}
      pied={enAttente ? (
        <>
          <Bouton variante="secondaire" icone={X} onClick={() => onChangerStatut(candidature, 'REFUSE')}>Refuser</Bouton>
          <Bouton variante="succes" icone={Check} onClick={() => onChangerStatut(candidature, 'ACCEPTE')}>Accepter</Bouton>
        </>
      ) : (
        <Bouton variante="fantome" icone={RotateCcw} onClick={() => onChangerStatut(candidature, 'EN_ATTENTE')}>
          Remettre en attente
        </Bouton>
      )}
    >
      <div className="candidat">
        <Avatar nom={etudiant.nom} taille={52} />
        <div>
          <p className="candidat__nom">{etudiant.nom}</p>
          <p className="texte-doux">{[etudiant.filiere, etudiant.niveau].filter(Boolean).join(' · ') || 'Profil incomplet'}</p>
        </div>
        <BadgeStatut statut={candidature.statut} />
      </div>

      <div className="boutons">
        <a className="btn btn--secondaire btn--sm" href={`mailto:${etudiant.email}`}><Mail size={15} /> {etudiant.email}</a>
        {etudiant.cv ? (
          <a className="btn btn--secondaire btn--sm" href={etudiant.cv} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> Voir le CV
          </a>
        ) : (
          <span className="texte-doux petit">CV non fourni</span>
        )}
      </div>

      <p className="texte-doux petit">Reçue le {formaterDate(candidature.dateCandidature)}</p>

      <div>
        <h3 className="sous-titre">Lettre de motivation</h3>
        <p className="lettre">{candidature.lettreMotivation}</p>
      </div>
    </Modale>
  )
}

export default DetailCandidature
