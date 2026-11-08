// Squelettes pendant le chargement (plus calme qu'un spinner)
function Chargement({ lignes = 4, hauteur = 64 }) {
  return (
    <div className="squelettes" aria-label="Chargement" role="status">
      {Array.from({ length: lignes }, (_, i) => (
        <div key={i} className="squelette" style={{ height: hauteur, animationDelay: `${i * 80}ms` }} />
      ))}
    </div>
  )
}

export default Chargement
