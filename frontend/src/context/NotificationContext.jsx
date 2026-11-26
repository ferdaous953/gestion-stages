import { createContext, useContext, useState } from 'react'
import { CircleAlert, CircleCheck } from 'lucide-react'

// Petit message temporaire en bas de l'ecran (« Offre publiée », erreurs…)
const NotificationContext = createContext(() => {})

export function NotificationProvider({ children }) {
  const [message, setMessage] = useState(null)

  // type : 'succes' ou 'erreur'
  function notifier(texte, type = 'succes') {
    const id = Date.now()
    setMessage({ id, texte, type })
    // Efface le message apres 4 secondes (sauf si un autre l'a remplace entre-temps)
    setTimeout(() => setMessage((actuel) => (actuel?.id === id ? null : actuel)), 4000)
  }

  return (
    <NotificationContext.Provider value={notifier}>
      {children}
      {message && (
        <div className={`toast toast--${message.type}`} role="status">
          {message.type === 'erreur' ? <CircleAlert size={18} /> : <CircleCheck size={18} />}
          {message.texte}
        </div>
      )}
    </NotificationContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useNotifier() {
  return useContext(NotificationContext)
}
