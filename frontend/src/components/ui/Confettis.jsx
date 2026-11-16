const COULEURS = ['var(--signal)', 'var(--tomate)', 'var(--accepte-plein)', 'var(--encre)']

// Pseudo-aleatoire deterministe (meme dessin a chaque rendu, pas de Math.random)
const alea = (i, graine) => {
  const x = Math.sin(i * 12.9898 + graine * 78.233) * 43758.5453
  return x - Math.floor(x)
}

function morceaux(nombre) {
  return Array.from({ length: nombre }, (_, i) => {
    const angle = (i / nombre) * Math.PI * 2 + alea(i, 1) * 0.4
    const force = 160 + alea(i, 2) * 260
    return {
      '--x': `${Math.cos(angle) * force}px`,
      '--y': `${Math.sin(angle) * force - 120}px`,
      '--r': `${Math.round(alea(i, 3) * 720 - 360)}deg`,
      '--d': `${Math.round(alea(i, 4) * 120)}ms`,
      '--c': COULEURS[i % COULEURS.length],
      '--l': `${6 + Math.round(alea(i, 5) * 6)}px`,
      rond: i % 5 === 0,
    }
  })
}

const MORCEAUX = morceaux(42)

// Explosion de confettis en CSS (rectangles, cercles) — jouee une fois a l'affichage
function Confettis() {
  return (
    <div className="confettis" aria-hidden="true">
      {MORCEAUX.map(({ rond, ...style }, i) => (
        <span key={i} className={`confetti ${rond ? 'confetti--rond' : ''}`} style={style} />
      ))}
    </div>
  )
}

export default Confettis
