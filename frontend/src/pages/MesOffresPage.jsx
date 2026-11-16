import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Briefcase, Inbox, Pencil, Plane, Plus, Trash2 } from 'lucide-react'
import { useMesOffres } from '../hooks/useOffres'
import { useCandidatures } from '../hooks/useCandidatures'
import { useNotifier } from '../context/NotificationContext'
import { offresApi } from '../api/offres'
import { formaterDate } from '../utils/dates'
import { codeEntreprise, numeroVol, ville } from '../utils/format'
import EnTetePage from '../components/ui/EnTetePage'
import Bouton from '../components/ui/Bouton'
import Chargement from '../components/ui/Chargement'
import MessageErreur from '../components/ui/MessageErreur'
import EtatVide from '../components/ui/EtatVide'
import Confirmation from '../components/ui/Confirmation'
import OffreFormModale from '../components/offres/OffreFormModale'

// Entreprise : « Publier une offre » + gestion de ses offres (presentees comme des billets)
function MesOffresPage() {
  const { offres, setDonnees, chargement, erreur, recharger } = useMesOffres()
  const { candidatures } = useCandidatures()
  const notifier = useNotifier()
  const [params, setParams] = useSearchParams()
  const [formulaire, setFormulaire] = useState(() => ({ ouvert: Boolean(params.get('publier')), offre: null }))
  const [aSupprimer, setASupprimer] = useState(null)

  // Lien direct depuis le tableau de bord : /offres?publier=1 (ouvre le formulaire puis nettoie l'URL)
  useEffect(() => {
    if (params.get('publier')) setParams({}, { replace: true })
  }, [params, setParams])

  const stats = useMemo(() => {
    const parOffre = {}
    for (const c of candidatures) {
      const id = c.offre?.idOffre
      parOffre[id] ??= { total: 0, EN_ATTENTE: 0, ACCEPTE: 0, REFUSE: 0 }
      parOffre[id].total += 1
      parOffre[id][c.statut] += 1
    }
    return parOffre
  }, [candidatures])

  const enregistree = (offre, edition) => {
    setDonnees((liste) => (edition
      ? liste.map((o) => (o.idOffre === offre.idOffre ? offre : o))
      : [offre, ...liste]))
    notifier(edition ? 'Offre mise à jour.' : 'Offre publiée : les étudiants peuvent déjà y postuler.')
  }

  const supprimer = async () => {
    try {
      await offresApi.supprimer(aSupprimer.idOffre)
      setDonnees((liste) => liste.filter((o) => o.idOffre !== aSupprimer.idOffre))
      notifier('Offre supprimée.')
      setASupprimer(null)
    } catch (e) {
      notifier(e.message, 'erreur')
    }
  }

  const ouvrirCreation = () => setFormulaire({ ouvert: true, offre: null })

  return (
    <div className="page">
      <EnTetePage
        titre="Mes offres"
        description="Publiez vos offres et suivez les candidatures reçues."
        actions={offres.length > 0 && <Bouton icone={Plus} onClick={ouvrirCreation}>Publier une offre</Bouton>}
      />

      {erreur ? (
        <MessageErreur message={erreur} onReessayer={recharger} />
      ) : chargement ? (
        <Chargement lignes={3} hauteur={120} />
      ) : offres.length === 0 ? (
        <EtatVide icone={Briefcase} titre="Aucune offre publiée"
          texte="Publiez votre première offre : les étudiants pourront y postuler immédiatement."
          action={<Bouton icone={Plus} onClick={ouvrirCreation}>Publier une offre</Bouton>} />
      ) : (
        <ul className="liste-cartes">
          {offres.map((o) => {
            const s = stats[o.idOffre] ?? { total: 0, EN_ATTENTE: 0, ACCEPTE: 0 }
            const e = o.entreprise ?? {}
            return (
              <li key={o.idOffre} className="billet billet--large">
                <div className="billet__corps">
                  <p className="billet__trajet">
                    <span className="billet__code">{codeEntreprise(e.nomEntreprise)}</span>
                    <span className="billet__vol"><Plane size={13} /></span>
                    <span className="billet__ville">{ville(e.adresse)}</span>
                    <span className="billet__numero">{numeroVol(o)}</span>
                  </p>
                  <p className="billet__titre">{o.titre}</p>
                  <p className="billet__entreprise">Publiée le {formaterDate(o.createdAt)}</p>
                  <div className="billet__actions">
                    <Bouton as={Link} to={`/candidatures?offre=${o.idOffre}`} variante="secondaire" taille="sm" icone={Inbox}>
                      Voir les candidatures
                    </Bouton>
                    <Bouton variante="fantome" taille="sm" icone={Pencil} aria-label="Modifier" title="Modifier"
                      onClick={() => setFormulaire({ ouvert: true, offre: o })} />
                    <Bouton variante="fantome" taille="sm" icone={Trash2} aria-label="Supprimer" title="Supprimer"
                      className="btn--danger-doux" onClick={() => setASupprimer(o)} />
                  </div>
                </div>
                <div className="billet__talon billet__talon--chiffres">
                  <span className="talon-chiffre"><strong>{s.total}</strong>reçue{s.total > 1 ? 's' : ''}</span>
                  <span className={`talon-chiffre ${s.EN_ATTENTE ? 'talon-chiffre--attente' : ''}`}><strong>{s.EN_ATTENTE}</strong>à traiter</span>
                  <span className="talon-chiffre talon-chiffre--accepte"><strong>{s.ACCEPTE}</strong>acceptée{s.ACCEPTE > 1 ? 's' : ''}</span>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <OffreFormModale
        key={formulaire.ouvert ? formulaire.offre?.idOffre ?? 'nouvelle' : 'fermee'}
        ouverte={formulaire.ouvert}
        offre={formulaire.offre}
        onFermer={() => setFormulaire({ ouvert: false, offre: null })}
        onEnregistree={enregistree}
      />

      <Confirmation
        ouverte={Boolean(aSupprimer)}
        titre="Supprimer cette offre ?"
        texte={aSupprimer && `« ${aSupprimer.titre} » et ses ${stats[aSupprimer.idOffre]?.total ?? 0} candidature(s) seront définitivement supprimées.`}
        libelle="Supprimer"
        onConfirmer={supprimer}
        onFermer={() => setASupprimer(null)}
      />
    </div>
  )
}

export default MesOffresPage
