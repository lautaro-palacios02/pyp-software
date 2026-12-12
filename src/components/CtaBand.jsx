import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

function CtaBand() {
  return (
    <section className="cta-dots on-dark relative overflow-hidden bg-cobalt py-20 text-white sm:py-24">
      <Reveal className="wrap relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <h2 data-split className="max-w-2xl text-balance text-[clamp(1.9rem,4.2vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          ¿Tenés una idea o un proceso para mejorar? Contanos.
        </h2>
        <a href="#contacto" className="btn btn-light shrink-0">
          Pedir presupuesto
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  )
}

export default CtaBand
