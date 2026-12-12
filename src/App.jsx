import Motion from "./components/Motion"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Marquee from "./components/Marquee"
import ScrollProgress from "./components/ScrollProgress"
import Services from "./components/Services"
import Process from "./components/Process"
import Projects from "./components/Projects"
import Technologies from "./components/Technologies"
import About from "./components/About"
import CtaBand from "./components/CtaBand"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import WhatsAppButton from "./components/WhatsAppButton"
import LegalPage, { NotFound } from "./components/LegalPage"
import CookieBanner from "./components/privacy/CookieBanner"
import CookieSettings from "./components/privacy/CookieSettings"

const legalRoutes = { "/privacidad": "privacidad", "/cookies": "cookies", "/terminos": "terminos" }

function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/"
  if (legalRoutes[path]) return <><LegalPage type={legalRoutes[path]} /><CookieBanner /><CookieSettings /></>
  if (path !== "/") return <NotFound />
  return (
    <Motion className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <ScrollProgress />
      <Navbar />
      <main id="contenido"><Hero /><Marquee /><Services /><Process /><Projects /><Technologies /><About /><CtaBand /><Contact /></main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
      <CookieSettings />
    </Motion>
  )
}
export default App
