import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MousePointerClick, Search, SearchX } from 'lucide-react'
import { useRequete } from '../../hooks/useRequete'
import { useNotifier } from '../../context/NotificationContext'
import { offresApi } from '../../api/offres'
import { candidaturesApi } from '../../api/candidatures'
import EnTetePage from '../../components/ui/EnTetePage'
import Chargement from '../../components/ui/Chargement'
import MessageErreur from '../../components/ui/MessageErreur'
import EtatVide from '../../components/ui/EtatVide'
import CarteOffre from '../../components/offres/CarteOffre'
import DetailOffre from '../../components/offres/DetailOffre'
import PostulerModale from '../../components/candidatures/PostulerModale'

// Etudiant : cas d'utilisation « Consulter les offres » et « Postuler a une offre »
// A gauche la liste des offres, a droite le detail de l'offre choisie (/offres/:id)
function OffresPage() {
  const { id } = useParams()
  const notifier = useNotifier()
  const { donnees: offres, chargement, erreur, recharger } = useRequete(offresApi.lister)
  const { donnees: candidatures, recharger: rechargerCandidatures } = useRequete(candidaturesApi.lister)

  const [recherche, setRecherche] = useState('')
  const [secteur, setSecteur] = useState('')
  const [postuler, setPostuler] = useState(false)

  // Liste des secteurs presents, sans doublons, pour le filtre
  const secteurs = []
  for (const o of offres) {
    const s = o.entreprise?.secteur
    if (s && !secteurs.includes(s)) secteurs.push(s)
  }

  // Filtre : texte recherche (titre, entreprise, adresse, description) + secteur choisi
  const texte = recherche.trim().toLowerCase()
  const offresVisibles = offres.filter((o) => {
    if (secteur && o.entreprise?.secteur !== secteur) return false
    const contenu = `${o.titre} ${o.entreprise?.nomEntreprise} ${o.entreprise?.adresse} ${o.description}`.toLowerCase()
    return contenu.includes(texte)
  })

  // Candidature de l'etudiant pour une offre (undefined s'il n'a pas postule)
  function candidaturePour(offre) {
    return candidatures.find((c) => c.offre?.idOffre === offre.idOffre)
  }

  const offreChoisie = offres.find((o) => String(o.idOffre) === id)

  return (
    <div className={`page ${id ? 'avec-detail' : ''}`}>
      <EnTetePage titre="Offres" description={`${offres.length} offre(s) de stage et d’alternance disponible(s)`} />

      <div className="filtres">
        <label className="recherche">
          <Search size={18} />
          <input type="search" placeholder="Rechercher un poste, une entreprise, une ville…"
            value={recherche} onChange={(e) => setRecherche(e.target.value)} />
        </label>
        <select className="input input--compact" value={secteur} onChange={(e) => setSecteur(e.target.value)}
          aria-label="Filtrer par secteur">
          <option value="">Tous les secteurs</option>
          {secteurs.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {erreur ? (
        <MessageErreur message={erreur} onReessayer={recharger} />
      ) : (
        <div className="liste-detail">
          <div className="liste-detail__liste liste">
            {chargement ? <Chargement /> : offresVisibles.length === 0 ? (
              <EtatVide icone={SearchX} titre="Aucune offre ne correspond" texte="Essayez un autre mot-clé ou un autre secteur." />
            ) : (
              offresVisibles.map((o) => (
                <CarteOffre key={o.idOffre} offre={o} active={o === offreChoisie} statut={candidaturePour(o)?.statut} />
              ))
            )}
          </div>

          <div className="liste-detail__detail carte">
            {offreChoisie ? (
              <DetailOffre offre={offreChoisie} candidature={candidaturePour(offreChoisie)} onPostuler={() => setPostuler(true)} />
            ) : id && !chargement ? (
              <EtatVide icone={SearchX} titre="Offre introuvable" texte="Elle a peut-être été retirée par l’entreprise."
                action={<Link to="/offres" className="lien">Toutes les offres</Link>} />
            ) : (
              <EtatVide icone={MousePointerClick} titre="Sélectionnez une offre"
                texte="Le détail du poste et le bouton pour postuler s’affichent ici." />
            )}
          </div>
        </div>
      )}

      {postuler && offreChoisie && (
        <PostulerModale
          offre={offreChoisie}
          onFermer={() => setPostuler(false)}
          onEnvoyee={() => {
            rechargerCandidatures()
            notifier('Candidature enregistrée avec le statut « En attente ».')
          }}
        />
      )}
    </div>
  )
}

export default OffresPage
