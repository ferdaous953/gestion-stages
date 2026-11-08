import Logo from './Logo'

const ETAPES = [
  ['Consultez', 'les offres de stage et d’alternance publiées par les entreprises.'],
  ['Postulez', 'en joignant une lettre de motivation, en quelques secondes.'],
  ['Suivez', 'chaque candidature jusqu’à la réponse de l’entreprise.'],
]

function CadreAuth({ children }) {
  return (
    <div className="auth">
      <section className="auth__panneau" aria-hidden="true">
        <Logo inverse />
        <div className="auth__accroche">
          <h2>Stages et alternance, du premier clic à la réponse.</h2>
          <ol className="auth__etapes">
            {ETAPES.map(([verbe, suite], i) => (
              <li key={verbe}>
                <span className="auth__num">{String(i + 1).padStart(2, '0')}</span>
                <p><strong>{verbe}</strong> {suite}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="auth__pied">Côté entreprise : publiez vos offres et traitez les candidatures au même endroit.</p>
      </section>

      <section className="auth__formulaire">
        <div className="auth__mobile-logo"><Logo /></div>
        <div className="auth__contenu">{children}</div>
      </section>
    </div>
  )
}

export default CadreAuth
