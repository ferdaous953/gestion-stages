function EtatVide({ icone: Icone, titre, texte, action, compact = false }) {
  return (
    <div className={`vide ${compact ? 'vide--compact' : ''}`}>
      {Icone && (
        <div className="vide__icone">
          <Icone size={20} strokeWidth={1.75} />
        </div>
      )}
      <p className="vide__titre">{titre}</p>
      {texte && <p className="vide__texte">{texte}</p>}
      {action && <div className="vide__action">{action}</div>}
    </div>
  )
}

export default EtatVide
