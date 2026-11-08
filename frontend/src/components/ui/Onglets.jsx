// Filtre segmente : [{ cle, libelle, nombre }]
function Onglets({ options, valeur, onChange, label }) {
  return (
    <div className="onglets" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.cle}
          role="tab"
          type="button"
          aria-selected={valeur === o.cle}
          className="onglet"
          onClick={() => onChange(o.cle)}
        >
          {o.libelle}
          {o.nombre !== undefined && <span className="onglet__nombre">{o.nombre}</span>}
        </button>
      ))}
    </div>
  )
}

export default Onglets
