// Un chiffre cle du tableau de bord (ex. « Candidatures envoyées : 3 »)
// couleur : neutre | attente | accepte
function Indicateur({ libelle, valeur, couleur = 'neutre', icone: Icone }) {
  return (
    <div className={`indicateur indicateur--${couleur}`}>
      <div className="indicateur__haut">
        <p className="indicateur__libelle">{libelle}</p>
        {Icone && <Icone size={18} className="indicateur__icone" />}
      </div>
      <p className="indicateur__valeur">{valeur}</p>
    </div>
  )
}

export default Indicateur
