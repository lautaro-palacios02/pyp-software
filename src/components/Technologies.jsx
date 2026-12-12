import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

const groups = [
  ['Interfaz', ['React', 'JavaScript']],
  ['Servidor', ['Node.js', 'APIs']],
  ['Datos', ['SQL', 'Bases de datos']],
  ['Infraestructura', ['Cloud', 'Git']],
]

function Technologies() {
  return (
    <section id="tecnologias" className="section-shell bg-sand">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeader
            eyebrow="Tecnologías"
            title="Tecnología moderna para soluciones modernas."
            description="Elegimos herramientas confiables y actuales para construir sistemas rápidos, seguros y preparados para evolucionar."
          />
        </Reveal>
        <Reveal delay={100}>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 sm:grid-cols-2">
            {groups.map(([group, items]) => (
              <div key={group} className="bg-paper p-6">
                <dt className="eyebrow !text-ink/70">{group}</dt>
                <dd className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="rounded-md bg-ink px-3 py-1.5 font-mono text-sm text-paper">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export default Technologies
