import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CircleAlert, CircleCheck, X } from 'lucide-react'
import Confettis from '../components/ui/Confettis'

const NotificationContext = createContext({ notifier: () => {}, celebrer: () => {} })

export function NotificationProvider({ children }) {
  const [liste, setListe] = useState([])
  const [fete, setFete] = useState(0)

  const fermer = useCallback((id) => setListe((l) => l.filter((n) => n.id !== id)), [])

  const notifier = useCallback((message, ton = 'succes') => {
    const id = crypto.randomUUID()
    setListe((l) => [...l.slice(-2), { id, message, ton }])
    setTimeout(() => fermer(id), 4200)
  }, [fermer])

  // Confettis (candidature envoyee, candidat accepte)
  const celebrer = useCallback(() => {
    setFete((f) => f + 1)
    setTimeout(() => setFete(0), 1800)
  }, [])

  const valeur = useMemo(() => ({ notifier, celebrer }), [notifier, celebrer])

  return (
    <NotificationContext.Provider value={valeur}>
      {children}
      {fete > 0 && <Confettis key={fete} />}
      <div className="toasts" role="status" aria-live="polite">
        {liste.map((n) => (
          <div key={n.id} className={`toast toast--${n.ton}`}>
            {n.ton === 'erreur' ? <CircleAlert size={18} /> : <CircleCheck size={18} />}
            <span>{n.message}</span>
            <button className="toast__fermer" onClick={() => fermer(n.id)} aria-label="Fermer">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useNotifier() {
  return useContext(NotificationContext).notifier
}

// oxlint-disable-next-line react/only-export-components
export function useCelebrer() {
  return useContext(NotificationContext).celebrer
}
