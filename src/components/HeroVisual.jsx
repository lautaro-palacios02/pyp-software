import CodeWindow from './CodeWindow'

const nav = ['Clientes', 'Stock', 'Pedidos', 'Reportes']
const bars = [38, 56, 44, 70, 52, 82, 64, 90]
const rows = [
  ['w-24', 'bg-emerald-400/80'],
  ['w-32', 'bg-[#f2c879]'],
  ['w-20', 'bg-emerald-400/80'],
  ['w-28', 'bg-[#ffb59f]'],
]

// Mockup ilustrativo de un sistema de gestión: sin datos ni cifras reales.
function HeroVisual() {
  return (
    <div className="relative w-full lg:pb-36 lg:pl-10">
      <div
        data-parallax="-30"
        className="hidden overflow-hidden rounded-xl border border-white/10 bg-[#0e1730] shadow-[0_30px_80px_rgba(0,0,0,0.35)] lg:block"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="ml-3 h-2 w-28 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-[8.5rem_1fr]">
          <div className="space-y-1 border-r border-white/10 p-3">
            {nav.map((item, index) => (
              <div
                key={item}
                className={`rounded-md px-3 py-2 font-mono text-[11px] ${
                  index === 0 ? 'bg-white/10 text-white' : 'text-slate-400'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="p-5">
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((card) => (
                <div key={card} className="rounded-lg border border-white/10 p-3">
                  <div className="h-1.5 w-10 rounded-full bg-white/20" />
                  <div className={`mt-3 h-3 rounded-full ${card === 0 ? 'w-16 bg-vermilion' : 'w-12 bg-white/30'}`} />
                </div>
              ))}
            </div>

            <div className="mt-4 flex h-28 items-end gap-2 rounded-lg border border-white/10 p-3">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className="bar-grow flex-1 rounded-sm bg-[#9db7ff]/70 last:bg-vermilion"
                  style={{ height: `${height}%`, '--d': `${700 + index * 90}ms` }}
                />
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {rows.map(([width, dot], index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className={`size-2 rounded-full ${dot} ${index === 0 ? 'pulse-dot' : ''}`} />
                  <span className={`h-2 rounded-full bg-white/20 ${width}`} />
                  <span className="ml-auto h-2 w-10 rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div data-parallax="40" className="lg:absolute lg:bottom-0 lg:left-0 lg:w-[72%]">
        <div className="float-soft">
          <CodeWindow />
        </div>
      </div>
    </div>
  )
}

export default HeroVisual
