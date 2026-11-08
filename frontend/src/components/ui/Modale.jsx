import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

// position : centre | droite (panneau lateral)
function Modale({ ouverte, onFermer, titre, sousTitre, position = 'centre', largeur, pied, children }) {
  const boite = useRef(null)

  useEffect(() => {
    if (!ouverte) return
    const precedent = document.activeElement
    const touche = (e) => e.key === 'Escape' && onFermer()
    document.addEventListener('keydown', touche)
    document.body.style.overflow = 'hidden'
    // Focus sur le premier champ, sinon sur la boite
    const premier = boite.current?.querySelector('input, textarea, select')
    ;(premier ?? boite.current)?.focus()
    return () => {
      document.removeEventListener('keydown', touche)
      document.body.style.overflow = ''
      precedent?.focus?.()
    }
  }, [ouverte, onFermer])

  if (!ouverte) return null

  return createPortal(
    <div className={`modale modale--${position}`} onMouseDown={(e) => e.target === e.currentTarget && onFermer()}>
      <div
        ref={boite}
        className="modale__boite"
        role="dialog"
        aria-modal="true"
        aria-label={typeof titre === 'string' ? titre : undefined}
        tabIndex={-1}
        style={largeur ? { maxWidth: largeur } : undefined}
      >
        <header className="modale__entete">
          <div>
            {titre && <h2 className="modale__titre">{titre}</h2>}
            {sousTitre && <p className="modale__sous-titre">{sousTitre}</p>}
          </div>
          <button className="btn btn--fantome btn--sm btn--icone" onClick={onFermer} aria-label="Fermer">
            <X size={18} />
          </button>
        </header>
        <div className="modale__corps">{children}</div>
        {pied && <footer className="modale__pied">{pied}</footer>}
      </div>
    </div>,
    document.body,
  )
}

export default Modale
