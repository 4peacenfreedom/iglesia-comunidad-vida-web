import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'

/**
 * Componente raíz de la aplicación.
 * Define la estructura general: Navbar fija + contenido principal + Footer.
 *
 * TODO Sprint 2: Agregar rutas adicionales (Sermons, Ministerios, Blog, etc.)
 * TODO Sprint 3: Agregar contexto de autenticación si se implementa área de miembros
 */
function App() {
  return (
    <div className="flex flex-col min-h-screen font-body">
      {/* Enlace de accesibilidad: saltar al contenido principal */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-verde-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold focus:outline-none focus:ring-2 focus:ring-dorado-500"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal" className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* TODO Sprint 2: Agregar más páginas aquí */}
          {/* <Route path="/ministerios" element={<Ministerios />} /> */}
          {/* <Route path="/sermones" element={<Sermones />} /> */}
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
