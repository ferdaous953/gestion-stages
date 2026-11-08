// Le backend (Gson) envoie les LocalDateTime au format ISO : "2026-06-01T09:00:00".
// On accepte aussi "2026-06-01 09:00:00" par securite.
function versDate(valeur) {
  if (!valeur) return null
  const normalise = valeur.includes('T') ? valeur : valeur.replace(' ', 'T')
  const date = new Date(normalise)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formaterDate(valeur, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  const date = versDate(valeur)
  if (!date) return valeur || '-'
  return date.toLocaleDateString('fr-FR', options)
}

// "il y a 3 jours", "aujourd'hui"...
export function formaterRelatif(valeur) {
  const date = versDate(valeur)
  if (!date) return '-'
  const jours = Math.floor((Date.now() - date.getTime()) / 86400000)
  if (jours <= 0) return "Aujourd'hui"
  if (jours === 1) return 'Hier'
  if (jours < 7) return `Il y a ${jours} jours`
  if (jours < 30) {
    const semaines = Math.floor(jours / 7)
    return `Il y a ${semaines} semaine${semaines > 1 ? 's' : ''}`
  }
  return formaterDate(valeur)
}
