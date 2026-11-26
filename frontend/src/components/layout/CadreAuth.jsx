import Logo from './Logo'

const ETAPES = [
  ['Créez votre compte', 'Étudiant ou entreprise.'],
  ['Postulez', 'Une lettre de motivation suffit.'],
  ['Suivez les réponses', 'Chaque statut, en temps réel.'],
]

// Cadre des pages Connexion et Inscription : presentation a gauche, formulaire a droite
function CadreAuth({ children }) {
  return (
    <div className="auth">
      <section className="auth__presentation">
        <Logo />
        <div>
          <h2>Stages et alternance, simplement.</h2>
          <ol className="auth__etapes">
            {ETAPES.map(([titre, texte], i) => (
              <li key={titre}>
                <span className="auth__numero">{i + 1}</span>
                <p><strong>{titre}</strong><br />{texte}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="auth__pied">Côté entreprise : publiez vos offres et répondez aux candidats au même endroit.</p>
      </section>

      <section className="auth__formulaire">
        <div className="auth__contenu">{children}</div>
      </section>
    </div>
  )
}

export default CadreAuth
