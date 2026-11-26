// Filtre a onglets. options : [{ cle, libelle, nombre }]
function Onglets({ options, valeur, onChange }) {
  return (
    <div className="onglets" role="tablist">
      {options.map((o) => (
        <button key={o.cle} type="button" role="tab" className="onglet"
          aria-selected={valeur === o.cle} onClick={() => onChange(o.cle)}>
          {o.libelle}
          <span className="onglet__nombre">{o.nombre}</span>
        </button>
      ))}
    </div>
  )
}

export default Onglets
