import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronRight, Inbox } from 'lucide-react'
import { useGestionCandidatures } from '../hooks/useCandidatures'
import { formaterRelatif } from '../utils/dates'
import EnTetePage from '../components/ui/EnTetePage'
import Onglets from '../components/ui/Onglets'
import Chargement from '../components/ui/Chargement'
import MessageErreur from '../components/ui/MessageErreur'
import EtatVide from '../components/ui/EtatVide'
import BadgeStatut from '../components/ui/BadgeStatut'
import Avatar from '../components/ui/Avatar'
import CandidaturePanneau from '../components/candidatures/CandidaturePanneau'

// Entreprise : « Gerer les candidatures »
function CandidaturesRecuesPage() {
  const { candidatures, chargement, erreur, recharger, changerStatut } = useGestionCandidatures()
  const [params, setParams] = useSearchParams()
  const [statut, setStatut] = useState('EN_ATTENTE')

  const offreFiltre = params.get('offre') ?? ''
  const ouverteId = Number(params.get('candidature')) || null

  const majParam = (cle, valeur) => {
    const p = new URLSearchParams(params)
    if (valeur) p.set(cle, valeur)
    else p.delete(cle)
    setParams(p, { replace: true })
  }

  const offres = useMemo(() => {
    const vues = new Map()
    candidatures.forEach((c) => c.offre && vues.set(String(c.offre.idOffre), c.offre.titre))
    return [...vues]
  }, [candidatures])

  const parOffre = offreFiltre ? candidatures.filter((c) => String(c.offre?.idOffre) === offreFiltre) : candidatures
  const compte = (s) => parOffre.filter((c) => c.statut === s).length
  const options = [
    { cle: 'EN_ATTENTE', libelle: 'À traiter', nombre: compte('EN_ATTENTE') },
    { cle: 'ACCEPTE', libelle: 'Acceptées', nombre: compte('ACCEPTE') },
    { cle: 'REFUSE', libelle: 'Refusées', nombre: compte('REFUSE') },
    { cle: 'TOUTES', libelle: 'Toutes', nombre: parOffre.length },
  ]
  const visibles = statut === 'TOUTES' ? parOffre : parOffre.filter((c) => c.statut === statut)
  const ouverte = candidatures.find((c) => c.id === ouverteId)

  return (
    <div className="page">
      <EnTetePage titre="Candidatures reçues" description="Ouvrez un dossier, lisez la lettre, puis répondez." />

      {erreur ? (
        <MessageErreur message={erreur} onReessayer={recharger} />
      ) : chargement ? (
        <Chargement lignes={5} hauteur={64} />
      ) : candidatures.length === 0 ? (
        <EtatVide icone={Inbox} titre="Aucune candidature reçue"
          texte="Les candidatures des étudiants à vos offres apparaîtront ici." />
      ) : (
        <>
          <div className="barre-filtres barre-filtres--ligne">
            <Onglets label="Filtrer par statut" options={options} valeur={statut} onChange={setStatut} />
            <select className="select select--compact" value={offreFiltre} aria-label="Filtrer par offre"
              onChange={(e) => majParam('offre', e.target.value)}>
              <option value="">Toutes les offres</option>
              {offres.map(([id, titre]) => <option key={id} value={id}>{titre}</option>)}
            </select>
          </div>

          {visibles.length === 0 ? (
            <EtatVide icone={Inbox} compact
              titre={statut === 'EN_ATTENTE' ? 'Tout est traité' : 'Aucune candidature ici'}
              texte={statut === 'EN_ATTENTE' ? 'Aucune candidature en attente de réponse.' : null} />
          ) : (
            <div className="tableau" role="table" aria-label="Candidatures">
              <div className="tableau__entete" role="row">
                <span role="columnheader">Étudiant</span>
                <span role="columnheader">Offre</span>
                <span role="columnheader">Reçue</span>
                <span role="columnheader">Statut</span>
                <span />
              </div>
              {visibles.map((c) => (
                <button key={c.id} role="row" className="tableau__ligne" onClick={() => majParam('candidature', c.id)}>
                  <span role="cell" className="tableau__etudiant">
                    <Avatar nom={c.etudiant?.nom} taille={34} />
                    <span>
                      <strong>{c.etudiant?.nom}</strong>
                      <small>{[c.etudiant?.filiere, c.etudiant?.niveau].filter(Boolean).join(' · ')}</small>
                    </span>
                  </span>
                  <span role="cell" className="tableau__offre tronque">{c.offre?.titre}</span>
                  <span role="cell" className="tableau__date">{formaterRelatif(c.dateCandidature)}</span>
                  <span role="cell"><BadgeStatut statut={c.statut} /></span>
                  <ChevronRight size={18} className="tableau__chevron" />
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <CandidaturePanneau
        candidature={ouverte}
        onFermer={() => majParam('candidature', null)}
        onChangerStatut={changerStatut}
      />
    </div>
  )
}

export default CandidaturesRecuesPage
