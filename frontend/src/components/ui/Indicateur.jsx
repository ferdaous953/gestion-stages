// Chiffre cle du tableau de bord
function Indicateur({ libelle, valeur, detail, ton }) {
  return (
    <div className={`indicateur ${ton ? `indicateur--${ton}` : ''}`}>
      <p className="indicateur__libelle">{libelle}</p>
      <p className="indicateur__valeur">{valeur}</p>
      {detail && <p className="indicateur__detail">{detail}</p>}
    </div>
  )
}

export default Indicateur
