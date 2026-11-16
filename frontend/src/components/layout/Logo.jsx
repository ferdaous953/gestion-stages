import { PlaneTakeoff } from 'lucide-react'

function Logo() {
  return (
    <span className="logo">
      <span className="logo__marque" aria-hidden="true">
        <PlaneTakeoff size={17} strokeWidth={2.2} />
      </span>
      <span className="logo__nom">Passerelle</span>
    </span>
  )
}

export default Logo
