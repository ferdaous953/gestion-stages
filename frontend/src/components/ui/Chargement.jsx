import { LoaderCircle } from 'lucide-react'

function Chargement({ texte = 'Chargement…' }) {
  return (
    <p className="chargement" role="status">
      <LoaderCircle size={18} className="tourne" /> {texte}
    </p>
  )
}

export default Chargement
