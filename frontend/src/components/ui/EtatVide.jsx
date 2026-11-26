// Message affiche quand une liste est vide (« Aucune candidature pour le moment »)
function EtatVide({ icone: Icone, titre, texte, action }) {
  return (
    <div className="vide">
      {Icone && <Icone size={28} className="vide__icone" />}
      <p className="vide__titre">{titre}</p>
      {texte && <p className="vide__texte">{texte}</p>}
      {action && <div className="vide__action">{action}</div>}
    </div>
  )
}

export default EtatVide
