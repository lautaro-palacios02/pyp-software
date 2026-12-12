import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from './Brand'

const navLinks = [
  ['Servicios', '#servicios'],
  ['Proceso', '#proceso'],
  ['Proyectos', '#proyectos'],
  ['Tecnologías', '#tecnologias'],
  ['Nosotros', '#nosotros'],
  ['Contacto', '#contacto'],
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 12)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 text-paper transition-colors duration-300 ${
        isScrolled || isOpen ? 'bg-ink/92 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="wrap flex h-[68px] items-center justify-between" aria-label="Navegación principal">
        <Brand />

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="nav-link text-sm font-medium text-slate-300 hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <a href="#contacto" className="btn btn-accent hidden !px-4 !py-2.5 lg:inline-flex">
          Pedir presupuesto
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-white/20 text-paper lg:hidden"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-menu" inert={!isOpen} className={`menu-panel lg:hidden ${isOpen ? 'is-open' : ''}`}>
        <div className="overflow-hidden">
          <div className="wrap flex flex-col pb-5">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="border-t border-white/10 py-3.5 text-base font-medium text-slate-200"
              >
                {label}
              </a>
            ))}
            <a href="#contacto" onClick={closeMenu} className="btn btn-accent mt-3">
              Pedir presupuesto
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
