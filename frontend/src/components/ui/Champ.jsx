import { useId } from 'react'

// Libelle + controle + aide/erreur. Le controle recoit l'id automatiquement.
function Champ({ libelle, aide, erreur, compteur, multiligne = false, as, children, className = '', ...props }) {
  const id = useId()
  const Controle = as ?? (multiligne ? 'textarea' : 'input')

  return (
    <div className={`champ ${erreur ? 'champ--erreur' : ''} ${className}`}>
      {(libelle || compteur) && (
        <div className="champ__entete">
          {libelle && <label htmlFor={id} className="champ__libelle">{libelle}</label>}
          {compteur}
        </div>
      )}
      {typeof children === 'function' ? (
        children(id)
      ) : (
        <Controle
          id={id}
          className={multiligne ? 'textarea' : as === 'select' ? 'select' : 'input'}
          aria-invalid={!!erreur || undefined}
          aria-describedby={aide || erreur ? `${id}-aide` : undefined}
          {...props}
        >
          {children}
        </Controle>
      )}
      {(erreur || aide) && (
        <p id={`${id}-aide`} className="champ__aide">{erreur || aide}</p>
      )}
    </div>
  )
}

export default Champ
