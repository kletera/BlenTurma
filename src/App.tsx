import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext'
import TopNavbar from './layouts/TopNavbar'
import Footer from './layouts/Footer'
import HeaderSide from './layouts/HeaderSide'
import Accueil from './pages/Accueil'
import PageError from './pages/PageError'
import Connexion from './pages/Connexion'
import DiscussionPage from './pages/DiscussionPage'
import Actualiter from './pages/Actualiter'
import InscriptionEntreprise from './pages/InscriptionEntreprise'

/* ---------- Layout VISITEUR (carré 1) ---------- */
function VisitorLayout() {
  const { isAuthenticated } = useAuth()

  // Un utilisateur déjà connecté n'a rien à faire sur les pages visiteur
  if (isAuthenticated) return <Navigate to="/actualite" replace />

  return (
    <div className='notConnect'>
      <TopNavbar />
      <Outlet />
      <Footer />
    </div>
  )
}

/* ---------- Layout UTILISATEUR (carré 2) ---------- */
function UserLayout() {
  const { isAuthenticated } = useAuth()

  // Un visiteur non connecté est renvoyé vers la connexion
  if (!isAuthenticated) return <Navigate to="/connexion" replace />

  return (
    <div style={{display:'flex'}}>
      <HeaderSide />
      <Outlet />
    </div>
  )
}

const router = createBrowserRouter([
  {
    // Visiteur
    element: <VisitorLayout />,
    errorElement: <PageError />,
    children: [
      { path: '/', element: <Accueil /> },
      { path: '/connexion', element: <Connexion /> },
      { path: '/inscription', element: <InscriptionEntreprise/> },
      // { path: '/politique-confidentialite', element: <Politique /> },
    ],
  },
  {
    // Connecté
    element: <UserLayout />,
    errorElement: <PageError />,
    children: [
      { path: '/actualite', element: <Actualiter /> },
      { path: '/discussion', element: <DiscussionPage /> },
      // { path: '/calendrier', element: <Calendrier /> },
      // { path: '/notification', element: <Notification /> },
      // { path: '/moderation', element: <Moderation /> },
      // { path: '/compte', element: <CompteUtilisateur /> },
    ],
  },
])

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App