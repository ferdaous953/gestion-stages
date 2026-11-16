// Chiffre cle du tableau de bord
// ton : neutre | attente | accepte | tomate
function Indicateur({ libelle, valeur, detail, ton = 'neutre', icone: Icone }) {
  return (
    <div className={`indicateur indicateur--${ton}`}>
      <div className="indicateur__haut">
        <p className="indicateur__libelle">{libelle}</p>
        {Icone && <span className="indicateur__icone"><Icone size={17} strokeWidth={2} /></span>}
      </div>
      <p className="indicateur__valeur">{valeur}</p>
      {detail && <p className="indicateur__detail">{detail}</p>}
    </div>
  )
}

export default Indicateur
