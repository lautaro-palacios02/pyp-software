import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// Capa de movimiento avanzado (GSAP). Todo corre sólo si el usuario NO pidió reducir movimiento.
// Los fades simples siguen en CSS (Reveal). Aquí: títulos por línea, parallax, líneas de proceso y cinta.
function Motion({ children, className }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1) Títulos: cada línea sube desde una máscara
        gsap.utils.toArray('[data-split]').forEach((el) => {
          const isHero = el.dataset.split === 'hero'
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: 1,
                ease: 'power4.out',
                stagger: 0.12,
                delay: isHero ? 0.15 : 0,
                scrollTrigger: isHero ? undefined : { trigger: el, start: 'top 85%', once: true },
              })
            },
          })
        })

        // 2) Parallax suave en el visual del hero (cada capa a distinta velocidad)
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          gsap.to(el, {
            y: Number(el.dataset.parallax),
            ease: 'none',
            scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: 0.6 },
          })
        })

        // 3) Proceso: la línea de cada paso se dibuja con el scroll
        gsap.utils.toArray('.step-line').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: line.parentElement, start: 'top 88%', end: 'top 50%', scrub: 0.6 },
            },
          )
        })

        // 4) Cinta: avanza sola y se acelera (o invierte) según la velocidad del scroll
        const track = root.current?.querySelector('.marquee-track')
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, duration: 55, ease: 'none', repeat: -1 })
          let settle
          let hovered = false
          ScrollTrigger.create({
            start: 0,
            end: 'max',
            onUpdate(self) {
              if (hovered) return
              const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 350)
              settle?.kill()
              settle = gsap
                .timeline()
                .to(loop, { timeScale: self.direction * boost, duration: 0.25, ease: 'power1.out' })
                .to(loop, { timeScale: 1, duration: 1.6, ease: 'power2.out' })
            },
          })
          const host = track.parentElement
          const pause = () => {
            hovered = true
            settle?.kill()
            gsap.to(loop, { timeScale: 0, duration: 0.4 })
          }
          const resume = () => {
            hovered = false
            gsap.to(loop, { timeScale: 1, duration: 0.6 })
          }
          host.addEventListener('pointerenter', pause)
          host.addEventListener('pointerleave', resume)
          host.addEventListener('focusin', pause)
          host.addEventListener('focusout', resume)
          return () => {
            host.removeEventListener('pointerenter', pause)
            host.removeEventListener('pointerleave', resume)
            host.removeEventListener('focusin', pause)
            host.removeEventListener('focusout', resume)
          }
        }
        return undefined
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}

export default Motion
