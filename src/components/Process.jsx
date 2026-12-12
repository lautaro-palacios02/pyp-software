import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

const steps = [
  ['01', 'Relevamiento', 'Entendemos el negocio, sus procesos, problemas y necesidades.'],
  ['02', 'Planificación', 'Definimos funcionalidades, alcance y estructura de la solución.'],
  ['03', 'Diseño', 'Diseñamos una experiencia moderna, simple y fácil de utilizar.'],
  ['04', 'Desarrollo', 'Construimos la plataforma utilizando tecnologías modernas y buenas prácticas.'],
  ['05', 'Implementación', 'Ponemos el sistema en funcionamiento y acompañamos su evolución.'],
]

function Process() {
  return (
    <section id="proceso" className="section-shell on-dark bg-ink text-paper">
      <div className="wrap">
        <Reveal>
          <SectionHeader
            dark
            eyebrow="Cómo trabajamos"
            title="De una idea a una solución real"
            description="Un proceso claro para convertir necesidades concretas en herramientas que simplifican el trabajo diario."
          />
        </Reveal>

        <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-5 md:gap-6">
          {steps.map(([number, title, description], index) => (
            <Reveal as="li" key={number} delay={index * 90} className="relative pt-5">
              <span className="step-line" aria-hidden="true" />
              <span className="font-mono text-sm font-medium text-[#ffb59f]">{number}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-slate-300">{description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Process
