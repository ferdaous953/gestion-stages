import { LoaderCircle } from 'lucide-react'

// variante : primaire | secondaire | fantome | succes | danger
function Bouton({
  variante = 'primaire',
  taille = 'md',
  icone: Icone,
  iconeFin: IconeFin,
  chargement = false,
  pleineLargeur = false,
  as: Composant = 'button',
  className = '',
  children,
  disabled,
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variante}`,
    `btn--${taille}`,
    pleineLargeur && 'btn--plein',
    !children && 'btn--icone',
    className,
  ].filter(Boolean).join(' ')

  return (
    <Composant
      className={classes}
      disabled={Composant === 'button' ? disabled || chargement : undefined}
      aria-busy={chargement || undefined}
      {...(Composant === 'button' && !props.type ? { type: 'button' } : {})}
      {...props}
    >
      {chargement ? <LoaderCircle size={16} className="tourne" /> : Icone && <Icone size={16} strokeWidth={2} />}
      {children && <span>{children}</span>}
      {IconeFin && !chargement && <IconeFin size={16} strokeWidth={2} />}
    </Composant>
  )
}

export default Bouton
