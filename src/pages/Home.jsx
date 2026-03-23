import { Helmet } from 'react-helmet-async'
import Hero from '../components/sections/Hero'
import Eventos from '../components/sections/Eventos'
import CenaComunidad from '../components/sections/CenaComunidad'
import VideoEnVivo from '../components/sections/VideoEnVivo'
import Ubicacion from '../components/sections/Ubicacion'

/**
 * Home — Página principal de Iglesia Comunidad Vida.
 * Orquesta todas las secciones del Sprint 1.
 *
 * TODO Sprint 2: Agregar secciones de Ministerios, Testimonios, Blog
 * TODO Sprint 3: Agregar sección de Donaciones
 */
const Home = () => {
  return (
    <>
      {/* SEO dinámico con React Helmet Async */}
      <Helmet>
        <title>Iglesia Comunidad Vida — Santiago del Monte, Cartago, Costa Rica</title>
        <meta
          name="description"
          content="Iglesia Comunidad Vida en Santiago del Monte, Cartago. Comunidad cristiana de fe, servicio y amor. Cena comunitaria cada viernes, servicios domingos 10am y miércoles 7pm."
        />
        <meta property="og:title" content="Iglesia Comunidad Vida — Cartago, Costa Rica" />
        <meta
          property="og:description"
          content="Una comunidad de fe viva en Santiago del Monte. Cena comunitaria cada viernes para ~300 personas. Ven y sé parte de la familia."
        />
        <link rel="canonical" href="https://iglesiacomunidadvida.cr" />
      </Helmet>

      {/* Sección 1 — Hero */}
      <Hero />

      {/* Sección 2 — Próximos Eventos */}
      <Eventos />

      {/* Sección 3 — Cena Comunitaria */}
      <CenaComunidad />

      {/* Sección 4 — Transmisión en Vivo */}
      <VideoEnVivo />

      {/* Sección 5 — Ubicación y Contacto */}
      <Ubicacion />
    </>
  )
}

export default Home
