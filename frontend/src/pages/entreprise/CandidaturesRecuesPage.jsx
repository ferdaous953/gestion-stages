import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Inbox, Search } from 'lucide-react'
import { useRequete } from '../../hooks/useRequete'
import { useNotifier } from '../../context/NotificationContext'
import { candidaturesApi } from '../../api/candidatures'
import { formaterDate } from '../../utils/dates'
import EnTetePage from '../../components/ui/EnTetePage'
import Onglets from '../../components/ui/Onglets'
import Chargement from '../../components/ui/Chargement'
import MessageErreur from '../../components/ui/MessageErreur'
import EtatVide from '../../components/ui/EtatVide'
import BadgeStatut from '../../components/ui/BadgeStatut'
import Avatar from '../../components/ui/Avatar'
import DetailCandidature from '../../components/candidatures/DetailCandidature'

const MESSAGES = {
  ACCEPTE: 'Candidature acceptée.',
  REFUSE: 'Candidature refusée.',
  EN_ATTENTE: 'Candidature remise en attente.',
}

// Entreprise : cas d'utilisation « Gerer les candidatures » (accepter ou refuser)
function CandidaturesRecuesPage() {
  const notifier = useNotifier()
  const { donnees: candidatures, setDonnees, chargement, erreur, recharger } = useRequete(candidaturesApi.lister)

  // Lien « Voir les candidatures » d'une offre : /candidatures?offre=3 -> filtre deja choisi
  const [params] = useSearchParams()
  const [offreFiltre, setOffreFiltre] = useState(params.get('offre') ?? '')
  const [statut, setStatut] = useState('EN_ATTENTE')
  const [recherche, setRecherche] = useState('')
  const [ouverteId, setOuverteId] = useState(null)

  async function changerStatut(candidature, nouveauStatut) {
    try {
      await candidaturesApi.changerStatut(candidature.id, nouveauStatut)
      // Met a jour la liste sans tout recharger
      setDonnees(candidatures.map((c) => (c.id === candidature.id ? { ...c, statut: nouveauStatut } : c)))
      notifier(`${MESSAGES[nouveauStatut]} ${candidature.etudiant?.nom ?? ''}`)
    } catch (e) {
      notifier(e.message, 'erreur')
    }
  }

  // Liste des offres (sans doublons) pour le filtre
  const offres = []
  for (const c of candidatures) {
    if (c.offre && !offres.some((o) => o.idOffre === c.offre.idOffre)) offres.push(c.offre)
  }

  // 1er filtre : offre choisie + recherche par nom ou filiere
  const texte = recherche.trim().toLowerCase()
  const filtrees = candidatures.filter((c) => {
    if (offreFiltre && String(c.offre?.idOffre) !== offreFiltre) return false
    const contenu = `${c.etudiant?.nom} ${c.etudiant?.filiere} ${c.etudiant?.niveau}`.toLowerCase()
    return contenu.includes(texte)
  })
  // 2e filtre : l'onglet de statut
  const visibles = statut === 'TOUTES' ? filtrees : filtrees.filter((c) => c.statut === statut)

  function nombre(s) {
    return filtrees.filter((c) => c.statut === s).length
  }
  const onglets = [
    { cle: 'EN_ATTENTE', libelle: 'À traiter', nombre: nombre('EN_ATTENTE') },
    { cle: 'ACCEPTE', libelle: 'Acceptées', nombre: nombre('ACCEPTE') },
    { cle: 'REFUSE', libelle: 'Refusées', nombre: nombre('REFUSE') },
    { cle: 'TOUTES', libelle: 'Toutes', nombre: filtrees.length },
  ]

  const ouverte = candidatures.find((c) => c.id === ouverteId)

  if (chargement) return <Chargement />
  if (erreur) return <MessageErreur message={erreur} onReessayer={recharger} />

  return (
    <div className="page">
      <EnTetePage titre="Candidatures reçues" description="Ouvrez un dossier, lisez la lettre, puis répondez." />

      {candidatures.length === 0 ? (
        <EtatVide icone={Inbox} titre="Aucune candidature reçue"
          texte="Les candidatures des étudiants à vos offres apparaîtront ici." />
      ) : (
        <>
          <div className="filtres">
            <Onglets options={onglets} valeur={statut} onChange={setStatut} />
            <label className="recherche recherche--petite">
              <Search size={16} />
              <input type="search" placeholder="Nom, filière…" value={recherche}
                onChange={(e) => setRecherche(e.target.value)} aria-label="Rechercher un candidat" />
            </label>
            <select className="input input--compact" value={offreFiltre} onChange={(e) => setOffreFiltre(e.target.value)}
              aria-label="Filtrer par offre">
              <option value="">Toutes les offres</option>
              {offres.map((o) => <option key={o.idOffre} value={o.idOffre}>{o.titre}</option>)}
            </select>
          </div>

          {visibles.length === 0 ? (
            <EtatVide icone={Inbox} titre="Aucune candidature ici" />
          ) : (
            <table className="tableau tableau--cliquable carte">
              <thead>
                <tr>
                  <th>Étudiant</th>
                  <th className="cacher-mobile">Offre</th>
                  <th className="cacher-mobile">Reçue le</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((c) => (
                  <tr key={c.id} onClick={() => setOuverteId(c.id)}>
                    <td>
                      <div className="tableau__etudiant">
                        <Avatar nom={c.etudiant?.nom} taille={34} />
                        <div>
                          <strong>{c.etudiant?.nom}</strong>
                          <p className="texte-doux petit">{[c.etudiant?.filiere, c.etudiant?.niveau].filter(Boolean).join(' · ')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="cacher-mobile">{c.offre?.titre}</td>
                    <td className="cacher-mobile">{formaterDate(c.dateCandidature)}</td>
                    <td><BadgeStatut statut={c.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {ouverte && (
        <DetailCandidature candidature={ouverte} onFermer={() => setOuverteId(null)} onChangerStatut={changerStatut} />
      )}
    </div>
  )
}

export default CandidaturesRecuesPage
