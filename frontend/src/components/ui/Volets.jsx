import { useEffect, useState } from 'react'

// Affichage a volets (split-flap) qui fait defiler une liste de mots
function Volets({ mots, longueur = 14, intervalle = 2600 }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % mots.length), intervalle)
    return () => clearInterval(id)
  }, [mots.length, intervalle])

  const mot = mots[index].toUpperCase().padEnd(longueur, ' ').slice(0, longueur)

  return (
    <span className="volets" aria-live="polite" aria-label={mots[index]}>
      {[...mot].map((lettre, i) => (
        <span key={`${index}-${i}`} className="volet" style={{ animationDelay: `${i * 35}ms` }} aria-hidden="true">
          {lettre === ' ' ? ' ' : lettre}
        </span>
      ))}
    </span>
  )
}

export default Volets
