import Logo from './Logo'
import Volets from '../ui/Volets'

const DESTINATIONS = ['Stage PFE', 'Alternance', "Stage d'été", 'Stage ouvrier', 'Premier poste']

const ETAPES = [
  ['Créez votre compte', 'Étudiant ou entreprise.'],
  ['Postulez', 'Une lettre de motivation suffit.'],
  ['Suivez les réponses', 'Chaque statut, en temps réel.'],
]

function CadreAuth({ children }) {
  return (
    <div className="auth">
      <section className="auth__panneau" aria-hidden="true">
        <Logo />

        <div className="auth__accroche">
          <h2>Stages et alternance, simplement.</h2>

          <div className="panneau-depart">
            <div className="panneau-depart__ligne">
              <Volets mots={DESTINATIONS} longueur={13} />
            </div>
          </div>

          <ol className="auth__etapes">
            {ETAPES.map(([titre, texte], i) => (
              <li key={titre}>
                <span className="auth__num">{String(i + 1).padStart(2, '0')}</span>
                <p><strong>{titre}</strong>{texte}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="auth__perforation" />
        <p className="auth__pied">Côté entreprise : publiez vos offres et répondez aux candidats au même endroit.</p>
      </section>

      <section className="auth__formulaire">
        <div className="auth__mobile-logo"><Logo /></div>
        <div className="auth__contenu">{children}</div>
      </section>
    </div>
  )
}

export default CadreAuth
