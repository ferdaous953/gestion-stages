import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Inbox, Pencil, Plus, Trash2 } from 'lucide-react'
import { useRequete } from '../../hooks/useRequete'
import { useNotifier } from '../../context/NotificationContext'
import { offresApi } from '../../api/offres'
import { candidaturesApi } from '../../api/candidatures'
import { formaterDate } from '../../utils/dates'
import EnTetePage from '../../components/ui/EnTetePage'
import Bouton from '../../components/ui/Bouton'
import Chargement from '../../components/ui/Chargement'
import MessageErreur from '../../components/ui/MessageErreur'
import EtatVide from '../../components/ui/EtatVide'
import Confirmation from '../../components/ui/Confirmation'
import FormulaireOffre from '../../components/offres/FormulaireOffre'

// Entreprise : cas d'utilisation « Publier une offre » + modifier / supprimer ses offres
function MesOffresPage() {
  const notifier = useNotifier()
  const { donnees: offres, chargement, erreur, recharger } = useRequete(offresApi.listerMesOffres)
  const { donnees: candidatures } = useRequete(candidaturesApi.lister)

  // formulaire : null = ferme, 'nouvelle' = creation, sinon l'offre a modifier
  const [formulaire, setFormulaire] = useState(null)
  const [aSupprimer, setASupprimer] = useState(null)

  function compter(offre, statut) {
    return candidatures.filter((c) => c.offre?.idOffre === offre.idOffre && (!statut || c.statut === statut)).length
  }

  function apresEnregistrement() {
    notifier(formulaire === 'nouvelle' ? 'Offre publiée : les étudiants peuvent déjà y postuler.' : 'Offre mise à jour.')
    setFormulaire(null)
    recharger()
  }

  async function supprimer() {
    try {
      await offresApi.supprimer(aSupprimer.idOffre)
      notifier('Offre supprimée.')
      setASupprimer(null)
      recharger()
    } catch (e) {
      notifier(e.message, 'erreur')
    }
  }

  if (chargement) return <Chargement />
  if (erreur) return <MessageErreur message={erreur} onReessayer={recharger} />

  return (
    <div className="page">
      <EnTetePage
        titre="Mes offres"
        description="Publiez vos offres et suivez les candidatures reçues."
        actions={<Bouton icone={Plus} onClick={() => setFormulaire('nouvelle')}>Publier une offre</Bouton>}
      />

      {offres.length === 0 ? (
        <EtatVide icone={Briefcase} titre="Aucune offre publiée"
          texte="Publiez votre première offre : les étudiants pourront y postuler immédiatement." />
      ) : (
        <ul className="liste">
          {offres.map((o) => (
            <li key={o.idOffre} className="carte offre-entreprise">
              <div className="offre-entreprise__texte">
                <p className="offre-entreprise__titre">{o.titre}</p>
                <p className="texte-doux petit">Publiée le {formaterDate(o.createdAt)}</p>
                <div className="boutons">
                  <Bouton as={Link} to={`/candidatures?offre=${o.idOffre}`} variante="secondaire" taille="sm" icone={Inbox}>
                    Voir les candidatures
                  </Bouton>
                  <Bouton variante="fantome" taille="sm" icone={Pencil} title="Modifier" aria-label="Modifier"
                    onClick={() => setFormulaire(o)} />
                  <Bouton variante="fantome" taille="sm" icone={Trash2} title="Supprimer" aria-label="Supprimer"
                    onClick={() => setASupprimer(o)} />
                </div>
              </div>
              <div className="offre-entreprise__chiffres">
                <p><strong>{compter(o)}</strong> reçue(s)</p>
                <p><strong>{compter(o, 'EN_ATTENTE')}</strong> à traiter</p>
                <p><strong>{compter(o, 'ACCEPTE')}</strong> acceptée(s)</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {formulaire && (
        <FormulaireOffre
          offre={formulaire === 'nouvelle' ? null : formulaire}
          onFermer={() => setFormulaire(null)}
          onEnregistree={apresEnregistrement}
        />
      )}

      <Confirmation
        ouverte={Boolean(aSupprimer)}
        titre="Supprimer cette offre ?"
        texte={aSupprimer && `« ${aSupprimer.titre} » et ses candidatures seront définitivement supprimées.`}
        libelle="Supprimer"
        onConfirmer={supprimer}
        onFermer={() => setASupprimer(null)}
      />
    </div>
  )
}

export default MesOffresPage
