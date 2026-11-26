import { LoaderCircle } from 'lucide-react'

// Bouton du site.
// variante : primaire | secondaire | fantome | succes | danger
// taille : sm | md | lg
// chargement : affiche une roue et desactive le bouton pendant un envoi
// as : pour afficher un lien (as={Link} to="/offres") avec le style d'un bouton
function Bouton({
  variante = 'primaire',
  taille = 'md',
  icone: Icone,
  chargement = false,
  pleineLargeur = false,
  as: Element = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = `btn btn--${variante} btn--${taille} ${pleineLargeur ? 'btn--plein' : ''} ${children ? '' : 'btn--icone'} ${className}`

  if (Element === 'button') {
    props.type = props.type ?? 'button'
    props.disabled = props.disabled || chargement
  }

  return (
    <Element className={classes} {...props}>
      {chargement ? <LoaderCircle size={16} className="tourne" /> : Icone && <Icone size={16} />}
      {children}
    </Element>
  )
}

export default Bouton
