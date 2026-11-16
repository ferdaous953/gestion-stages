// Petites fonctions d'affichage pour le theme « embarquement »

// "Nordline Systems" -> "NOR" (code facon aeroport)
export function codeEntreprise(nom = '') {
  const lettres = nom
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z]/g, '')
    .toUpperCase()
  return (lettres + 'XXX').slice(0, 3)
}

// "Les Berges du Lac 2, Tunis" -> "Tunis"
export function ville(adresse) {
  if (!adresse) return 'À distance'
  const morceaux = adresse.split(',').map((m) => m.trim()).filter(Boolean)
  return morceaux[morceaux.length - 1] || adresse
}

// Numero de vol : NOR-0012
export function numeroVol(offre) {
  return `${codeEntreprise(offre?.entreprise?.nomEntreprise)}-${String(offre?.idOffre ?? 0).padStart(4, '0')}`
}
