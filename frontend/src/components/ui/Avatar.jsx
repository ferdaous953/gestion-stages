// Pastille avec les initiales : « Amira Ben Salah » -> « AB »
function initiales(nom = '') {
  const mots = nom.trim().split(' ').filter(Boolean)
  const lettres = (mots[0]?.[0] ?? '') + (mots[1]?.[0] ?? '')
  return lettres.toUpperCase() || '?'
}

function Avatar({ nom, taille = 36 }) {
  return (
    <span className="avatar" style={{ width: taille, height: taille, fontSize: taille * 0.38 }} aria-hidden="true">
      {initiales(nom)}
    </span>
  )
}

export default Avatar
