import Reveal from './Reveal'

const principles = ['Software a medida', 'Soluciones escalables', 'Atención personalizada']

function About() {
  return (
    <section id="nosotros" className="section-shell">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Sobre PYP</p>
          <ul className="mt-6 space-y-3 border-l-2 border-ink pl-5">
            {principles.map((item) => (
              <li key={item} className="font-mono text-sm text-ink">{item}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <h2 data-split className="max-w-3xl text-balance text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            Tecnología enfocada en resolver problemas reales.
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
            En PYP Software desarrollamos soluciones digitales enfocadas en mejorar la forma en que las empresas trabajan. Analizamos cada necesidad y construimos software adaptado a los procesos reales de nuestros clientes.
          </p>
          <p className="mt-6 max-w-2xl font-mono text-xs leading-6 text-ink/70">
            [COMPLETAR] Quiénes somos: equipo, año de inicio, ciudad y país.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default About
