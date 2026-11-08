import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Search, SearchX, MousePointerClick } from 'lucide-react'
import { useOffres } from '../hooks/useOffres'
import { useCandidatures } from '../hooks/useCandidatures'
import { useNotifier } from '../context/NotificationContext'
import EnTetePage from '../components/ui/EnTetePage'
import Chargement from '../components/ui/Chargement'
import MessageErreur from '../components/ui/MessageErreur'
import EtatVide from '../components/ui/EtatVide'
import OffreLigne from '../components/offres/OffreLigne'
import OffreDetail from '../components/offres/OffreDetail'
import PostulerModale from '../components/candidatures/PostulerModale'

const normaliser = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// Etudiant : « Consulter les offres » + « Postuler a une offre »
function OffresPage() {
  const { id } = useParams()
  const { offres, chargement, erreur, recharger } = useOffres()
  const { candidatures, recharger: rechargerCandidatures } = useCandidatures()
  const notifier = useNotifier()
  const [recherche, setRecherche] = useState('')
  const [secteur, setSecteur] = useState('')
  const [postuler, setPostuler] = useState(false)

  const secteurs = useMemo(
    () => [...new Set(offres.map((o) => o.entreprise?.secteur).filter(Boolean))].sort(),
    [offres],
  )

  const candidatureParOffre = useMemo(
    () => Object.fromEntries(candidatures.map((c) => [c.offre?.idOffre, c])),
    [candidatures],
  )

  const visibles = useMemo(() => {
    const q = normaliser(recherche.trim())
    return offres.filter((o) => {
      if (secteur && o.entreprise?.secteur !== secteur) return false
      if (!q) return true
      return normaliser(`${o.titre} ${o.entreprise?.nomEntreprise} ${o.description} ${o.entreprise?.adresse}`).includes(q)
    })
  }, [offres, recherche, secteur])

  const selection = offres.find((o) => String(o.idOffre) === id)

  return (
    <div className={`page page--large ${id ? 'avec-detail' : ''}`}>
      <EnTetePage
        titre="Offres"
        description={chargement ? 'Chargement des offres…' : `${offres.length} offres de stage et d’alternance disponibles`}
      />

      <div className="barre-filtres">
        <label className="recherche">
          <Search size={17} />
          <input
            type="search"
            placeholder="Rechercher un poste, une entreprise, une ville…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </label>
        <div className="puces" role="group" aria-label="Filtrer par secteur">
          <button type="button" className="puce" aria-pressed={!secteur} onClick={() => setSecteur('')}>Tous</button>
          {secteurs.map((s) => (
            <button key={s} type="button" className="puce" aria-pressed={secteur === s}
              onClick={() => setSecteur(secteur === s ? '' : s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {erreur ? (
        <MessageErreur message={erreur} onReessayer={recharger} />
      ) : (
        <div className="maitre-detail">
          <div className="maitre-detail__liste">
            {chargement ? (
              <Chargement lignes={5} hauteur={96} />
            ) : visibles.length === 0 ? (
              <EtatVide icone={SearchX} titre="Aucune offre ne correspond"
                texte="Essayez un autre mot-clé ou retirez le filtre de secteur." compact />
            ) : (
              visibles.map((o) => (
                <OffreLigne key={o.idOffre} offre={o} active={String(o.idOffre) === id}
                  statut={candidatureParOffre[o.idOffre]?.statut} />
              ))
            )}
          </div>

          <div className="maitre-detail__detail">
            {selection ? (
              <OffreDetail
                offre={selection}
                candidature={candidatureParOffre[selection.idOffre]}
                onPostuler={() => setPostuler(true)}
              />
            ) : (
              !chargement && (
                <EtatVide icone={MousePointerClick} titre="Sélectionnez une offre"
                  texte="Le détail du poste et le bouton pour postuler s’affichent ici." />
              )
            )}
          </div>
        </div>
      )}

      <PostulerModale
        key={postuler ? selection?.idOffre : 'fermee'}
        offre={selection}
        ouverte={postuler}
        onFermer={() => setPostuler(false)}
        onSucces={() => {
          rechargerCandidatures({ silencieux: true })
          notifier('Candidature enregistrée avec le statut « En attente ».')
        }}
      />
    </div>
  )
}

export default OffresPage
