import { useId } from 'react'

// Un champ de formulaire : libelle + saisie + texte d'aide (ou message d'erreur).
// type="textarea" ou type="select" pour les autres controles ; les autres props vont au controle.
function Champ({ libelle, aide, erreur, action, type = 'text', children, ...props }) {
  const id = useId()

  let controle
  if (type === 'textarea') {
    controle = <textarea id={id} className="input input--texte" {...props} />
  } else if (type === 'select') {
    controle = <select id={id} className="input" {...props}>{children}</select>
  } else {
    controle = <input id={id} className="input" type={type} {...props} />
  }

  return (
    <div className={`champ ${erreur ? 'champ--erreur' : ''}`}>
      <div className="champ__entete">
        <label htmlFor={id} className="champ__libelle">{libelle}</label>
        {action}
      </div>
      {controle}
      {(erreur || aide) && <p className="champ__aide">{erreur || aide}</p>}
    </div>
  )
}

export default Champ
