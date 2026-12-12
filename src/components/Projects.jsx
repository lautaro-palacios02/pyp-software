import { projects } from '../data/projects'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

const layout = [
  { span: 'md:col-span-4', tone: 'bg-white text-ink', tag: 'border-ink/25 text-ink/75', desc: 'text-ink/75', num: 'text-vermilion' },
  { span: 'md:col-span-2', tone: 'bg-cobalt text-white', tag: 'border-white/40 text-white', desc: 'text-white/90', num: 'text-white' },
  { span: 'md:col-span-2', tone: 'bg-sand text-ink', tag: 'border-ink/30 text-ink/80', desc: 'text-ink/80', num: 'text-vermilion' },
  { span: 'md:col-span-4', tone: 'bg-ink text-paper', tag: 'border-white/30 text-slate-200', desc: 'text-slate-300', num: 'text-[#ffb59f]' },
  { span: 'md:col-span-3', tone: 'bg-white text-ink', tag: 'border-ink/25 text-ink/75', desc: 'text-ink/75', num: 'text-vermilion' },
  { span: 'md:col-span-3', tone: 'bg-sand text-ink', tag: 'border-ink/30 text-ink/80', desc: 'text-ink/80', num: 'text-vermilion' },
]

function Projects() {
  return (
    <section id="proyectos" className="section-shell">
      <div className="wrap">
        <Reveal>
          <SectionHeader
            eyebrow="Proyectos"
            title="Sistemas que desarrollamos"
            description="Algunos de los tipos de solución que construimos para distintos rubros."
          />
          <p className="mt-4 font-mono text-xs text-ink/70">
            [COMPLETAR] Reemplazar por casos reales con cliente, resultado y capturas.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 md:grid-cols-6">
          {projects.map((project, index) => {
            const style = layout[index]
            return (
              <Reveal as="li" key={project.number} delay={(index % 3) * 110} className={style.span}>
                <article className={`tile flex h-full min-h-60 flex-col justify-between rounded-2xl p-6 sm:p-8 ${style.tone}`}>
                  <span className={`font-mono text-sm ${style.num}`}>{project.number}</span>
                  <div className="mt-10">
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">{project.title}</h3>
                    <p className={`mt-3 max-w-md text-[15px] leading-6 ${style.desc}`}>{project.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className={`rounded-full border px-3 py-1 font-mono text-[11px] ${style.tag}`}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Projects
