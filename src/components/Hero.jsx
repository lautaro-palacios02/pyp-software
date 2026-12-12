import { ArrowRight } from 'lucide-react'
import HeroCanvas from './HeroCanvas'
import HeroVisual from './HeroVisual'

const points = ['Software a medida', 'Soluciones escalables', 'Atención personalizada']

function Hero() {
  return (
    <section id="inicio" className="on-dark relative isolate overflow-hidden bg-ink text-paper">
      <HeroCanvas />
      <div className="wrap relative grid min-h-[min(100svh,52rem)] items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-28">
        <div>
          <p style={{ '--d': '0ms' }} className="hero-in font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#ffb59f]">
            Software · Automatización · Gestión
          </p>
          <h1 data-split="hero" className="mt-6 text-balance text-[clamp(2.5rem,6.2vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Software diseñado para hacer crecer <span className="text-[#ffb59f]">empresas.</span>
          </h1>
          <p style={{ '--d': '260ms' }} className="hero-in mt-7 max-w-xl text-pretty text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Desarrollamos sistemas y soluciones digitales a medida para optimizar procesos, automatizar tareas y ayudar a empresas a trabajar de forma más eficiente.
          </p>
          <div style={{ '--d': '400ms' }} className="hero-in mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contacto" className="btn btn-accent">
              Pedir presupuesto
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#servicios" className="btn border border-white/25 text-paper">
              Ver servicios
            </a>
          </div>
          <ul style={{ '--d': '520ms' }} className="hero-in mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-slate-300" aria-label="Características principales">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span className="size-1.5 bg-vermilion" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ '--d': '300ms' }} className="hero-in w-full lg:justify-self-end lg:max-w-xl">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}

export default Hero
