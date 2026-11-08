import { createContext, useCallback, useContext, useState } from 'react'
import { CircleAlert, CircleCheck, X } from 'lucide-react'

const NotificationContext = createContext(() => {})

export function NotificationProvider({ children }) {
  const [liste, setListe] = useState([])

  const fermer = useCallback((id) => setListe((l) => l.filter((n) => n.id !== id)), [])

  const notifier = useCallback((message, ton = 'succes') => {
    const id = crypto.randomUUID()
    setListe((l) => [...l.slice(-2), { id, message, ton }])
    setTimeout(() => fermer(id), 4200)
  }, [fermer])

  return (
    <NotificationContext.Provider value={notifier}>
      {children}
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
  return useContext(NotificationContext)
}
