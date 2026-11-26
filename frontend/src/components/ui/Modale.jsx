import { useEffect } from 'react'
import { X } from 'lucide-react'

// Fenetre par-dessus la page. Se ferme avec la croix, la touche Echap ou un clic a cote.
// pied : boutons affiches en bas (Annuler / Enregistrer…)
function Modale({ ouverte, onFermer, titre, sousTitre, largeur = 560, pied, children }) {
  useEffect(() => {
    if (!ouverte) return
    function surTouche(e) {
      if (e.key === 'Escape') onFermer()
    }
    document.addEventListener('keydown', surTouche)
    return () => document.removeEventListener('keydown', surTouche)
  }, [ouverte, onFermer])

  if (!ouverte) return null

  return (
    <div className="modale" onClick={onFermer}>
      {/* stopPropagation : un clic dans la boite ne doit pas fermer la fenetre */}
      <div className="modale__boite" style={{ maxWidth: largeur }} role="dialog" aria-modal="true"
        aria-label={titre} onClick={(e) => e.stopPropagation()}>
        <header className="modale__entete">
          <div>
            {titre && <h2 className="modale__titre">{titre}</h2>}
            {sousTitre && <p className="modale__sous-titre">{sousTitre}</p>}
          </div>
          <button className="btn btn--fantome btn--icone" onClick={onFermer} aria-label="Fermer">
            <X size={18} />
          </button>
        </header>
        <div className="modale__corps">{children}</div>
        {pied && <footer className="modale__pied">{pied}</footer>}
      </div>
    </div>
  )
}

export default Modale
