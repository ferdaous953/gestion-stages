import { STATUTS } from '../../utils/constantes'

const TEXTES = { EN_ATTENTE: 'En attente', ACCEPTE: 'Acceptée', REFUSE: 'Refusée' }

// Tampon facon passeport ; la cle force l'animation a chaque changement de statut
function Tampon({ statut, date }) {
  const s = STATUTS[statut] ?? STATUTS.EN_ATTENTE
  return (
    <div key={statut} className={`tampon tampon--${s.ton}`} role="img" aria-label={`Statut : ${s.libelle}`}>
      <span className="tampon__ligne">Passerelle</span>
      <span className="tampon__texte">{TEXTES[statut]}</span>
      {date && <span className="tampon__ligne">{date}</span>}
    </div>
  )
}

export default Tampon
