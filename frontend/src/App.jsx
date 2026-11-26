import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import Layout from './components/layout/Layout'
import { RouteProtegee, RoutePublique, SelonRole } from './components/layout/RouteProtegee'

import ConnexionPage from './pages/auth/ConnexionPage'
import InscriptionPage from './pages/auth/InscriptionPage'
import AccueilEtudiantPage from './pages/etudiant/AccueilEtudiantPage'
import OffresPage from './pages/etudiant/OffresPage'
import MesCandidaturesPage from './pages/etudiant/MesCandidaturesPage'
import AccueilEntreprisePage from './pages/entreprise/AccueilEntreprisePage'
import MesOffresPage from './pages/entreprise/MesOffresPage'
import CandidaturesRecuesPage from './pages/entreprise/CandidaturesRecuesPage'
import ProfilPage from './pages/ProfilPage'
import IntrouvablePage from './pages/IntrouvablePage'

// Une meme adresse affiche une page differente selon le role (etudiant ou entreprise)
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Cas d'utilisation : Creer un compte / S'authentifier */}
            <Route element={<RoutePublique />}>
              <Route path="connexion" element={<ConnexionPage />} />
              <Route path="inscription" element={<InscriptionPage />} />
            </Route>

            {/* Tous les autres cas d'utilisation incluent « S'authentifier » */}
            <Route element={<RouteProtegee />}>
              <Route element={<Layout />}>
                <Route index element={<Navigate to="/tableau-de-bord" replace />} />
                <Route path="tableau-de-bord"
                  element={<SelonRole etudiant={<AccueilEtudiantPage />} entreprise={<AccueilEntreprisePage />} />} />
                <Route path="offres"
                  element={<SelonRole etudiant={<OffresPage />} entreprise={<MesOffresPage />} />} />
                <Route path="offres/:id"
                  element={<SelonRole etudiant={<OffresPage />} entreprise={<Navigate to="/offres" replace />} />} />
                <Route path="candidatures"
                  element={<SelonRole etudiant={<MesCandidaturesPage />} entreprise={<CandidaturesRecuesPage />} />} />
                <Route path="profil" element={<ProfilPage />} />
              </Route>
            </Route>

            <Route path="*" element={<IntrouvablePage />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
