const TEINTES = 6

function initiales(nom = '') {
  const mots = nom.trim().split(/\s+/).filter(Boolean)
  return ((mots[0]?.[0] ?? '') + (mots[1]?.[0] ?? '')).toUpperCase() || '?'
}

function teinte(nom = '') {
  let h = 0
  for (const c of nom) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h % TEINTES
}

// forme : rond (personne) | carre (entreprise)
function Avatar({ nom, taille = 36, forme = 'rond' }) {
  return (
    <span
      className={`avatar avatar--${forme} avatar--t${teinte(nom)}`}
      style={{ width: taille, height: taille, fontSize: taille * 0.38 }}
      aria-hidden="true"
    >
      {initiales(nom)}
    </span>
  )
}

export default Avatar
