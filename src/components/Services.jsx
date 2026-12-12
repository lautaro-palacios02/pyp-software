import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

function Services() {
  return (
    <section id="servicios" className="section-shell">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow="Servicios"
            title="Qué hacemos"
            description="Desde un sistema completo hasta la automatización de una tarea: construimos lo que tu empresa necesita."
          />
          <a href="#contacto" className="btn btn-primary mt-8">
            Pedir presupuesto
          </a>
        </Reveal>

        <ol className="border-t border-ink/15">
          {services.map((service, index) => (
            <Reveal as="li" key={service.title} delay={index * 40} className="border-b border-ink/15">
              <div className="service-row relative isolate grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-7 sm:grid-cols-[3.5rem_15rem_1fr_auto]">
                <span className="font-mono text-sm text-vermilion">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="service-title text-xl font-semibold tracking-[-0.015em] text-ink">{service.title}</h3>
                <p className="col-span-2 col-start-2 text-[15px] leading-6 text-ink/75 sm:col-span-1 sm:col-start-3">
                  {service.description}
                </p>
                <ArrowUpRight size={20} className="arrow col-start-3 row-start-1 text-ink/50 sm:col-start-4" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Services
