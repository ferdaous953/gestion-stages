function EnTetePage({ surTitre, titre, description, actions }) {
  return (
    <header className="entete-page">
      <div>
        {surTitre && <p className="entete-page__sur-titre">{surTitre}</p>}
        <h1 className="entete-page__titre">{titre}</h1>
        {description && <p className="entete-page__description">{description}</p>}
      </div>
      {actions && <div className="entete-page__actions">{actions}</div>}
    </header>
  )
}

export default EnTetePage
