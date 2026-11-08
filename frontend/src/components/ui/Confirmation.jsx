import { useState } from 'react'
import Modale from './Modale'
import Bouton from './Bouton'

function Confirmation({ ouverte, titre, texte, libelle = 'Confirmer', variante = 'danger', onConfirmer, onFermer }) {
  const [envoi, setEnvoi] = useState(false)

  const confirmer = async () => {
    setEnvoi(true)
    try {
      await onConfirmer()
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <Modale
      ouverte={ouverte}
      onFermer={onFermer}
      titre={titre}
      largeur={440}
      pied={
        <>
          <Bouton variante="fantome" onClick={onFermer}>Annuler</Bouton>
          <Bouton variante={variante} chargement={envoi} onClick={confirmer}>{libelle}</Bouton>
        </>
      }
    >
      <p className="texte-doux">{texte}</p>
    </Modale>
  )
}

export default Confirmation
