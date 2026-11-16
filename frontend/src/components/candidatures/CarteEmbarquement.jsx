import { Plane } from 'lucide-react'
import { formaterDate } from '../../utils/dates'
import { codeEntreprise, numeroVol, ville } from '../../utils/format'
import BadgeStatut from '../ui/BadgeStatut'

// Confirmation d'une candidature presentee comme une carte d'embarquement
function CarteEmbarquement({ candidature, passager }) {
  const { offre } = candidature
  const e = offre?.entreprise ?? {}
  return (
    <div className="carte-embarquement">
      <div className="carte-embarquement__bande">
        <span>Récapitulatif</span>
        <Plane size={16} />
      </div>
      <div className="carte-embarquement__corps">
        <div className="carte-embarquement__principal">
          <div className="carte-embarquement__trajet">
            <span>{codeEntreprise(e.nomEntreprise)}</span>
            <span className="carte-embarquement__fleche" aria-hidden="true" />
            <span>{ville(e.adresse).slice(0, 3).toUpperCase()}</span>
          </div>
          <dl className="champs-billet champs-billet--compact">
            <div><dt>Passager</dt><dd>{passager}</dd></div>
            <div><dt>Vol</dt><dd>{numeroVol(offre)}</dd></div>
            <div className="champs-billet__large"><dt>Poste</dt><dd>{offre?.titre}</dd></div>
            <div><dt>Destination</dt><dd>{e.nomEntreprise}</dd></div>
            <div><dt>Date</dt><dd>{formaterDate(candidature.dateCandidature)}</dd></div>
          </dl>
        </div>
        <div className="carte-embarquement__talon">
          <span className="carte-embarquement__etiquette">Statut</span>
          <BadgeStatut statut={candidature.statut} />
          <span className="carte-embarquement__etiquette">Siège</span>
          <span className="carte-embarquement__siege">{String(candidature.id).padStart(2, '0')}A</span>
          <CodeBarres graine={candidature.id} />
        </div>
      </div>
    </div>
  )
}

// Code-barres decoratif : barres pleines de largeurs variables (pas de degrade)
const largeursBarres = (graine) =>
  Array.from({ length: 26 }, (_, i) => 1 + (Math.abs(Math.floor(Math.sin(graine * 31 + i * 7.13) * 1000)) % 3))

function CodeBarres({ graine = 1 }) {
  const barres = largeursBarres(graine)
  return (
    <span className="code-barres" aria-hidden="true">
      {barres.map((l, i) => <span key={i} style={{ width: l }} />)}
    </span>
  )
}

export default CarteEmbarquement
