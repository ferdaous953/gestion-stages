// Titre d'une page, avec une description et des boutons a droite (optionnels)
function EnTetePage({ titre, description, actions }) {
  return (
    <header className="entete-page">
      <div>
        <h1>{titre}</h1>
        {description && <p className="entete-page__description">{description}</p>}
      </div>
      {actions && <div className="entete-page__actions">{actions}</div>}
    </header>
  )
}

export default EnTetePage
