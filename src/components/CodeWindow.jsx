import { useEffect, useState } from 'react'

const colors = { k: '#9db7ff', f: '#ffb59f', s: '#f2c879', c: '#8f9bb3', p: '#e6ebf5' }

// Ejemplo ilustrativo de código; no representa un proyecto real.
const lines = [
  [['// pedidos.js', 'c']],
  [['export async function ', 'k'], ['crearPedido', 'f'], ['(datos) {', 'p']],
  [['  const ', 'k'], ['cliente = await ', 'p'], ['buscarCliente', 'f'], ['(datos.id)', 'p']],
  [['  const ', 'k'], ['stock = await ', 'p'], ['reservarStock', 'f'], ['(datos.items)', 'p']],
  [['  if (!stock.ok) ', 'p'], ['throw ', 'k'], ['new Error', 'f'], ['(', 'p'], ["'Sin stock'", 's'], [')', 'p']],
  [['  await ', 'k'], ['notificar', 'f'], ['(cliente, ', 'p'], ["'pedido-confirmado'", 's'], [')', 'p']],
  [['  return ', 'k'], ['{ estado: ', 'p'], ["'ok'", 's'], [' }', 'p']],
  [['}', 'p']],
]

const total = lines.flat().reduce((sum, [text]) => sum + text.length, 0)

function renderLines(count) {
  let left = count
  return lines.map((tokens, index) => {
    const parts = []
    for (const [text, kind] of tokens) {
      if (left <= 0) break
      const slice = text.slice(0, left)
      left -= slice.length
      parts.push(<span key={parts.length} style={{ color: colors[kind] }}>{slice}</span>)
    }
    return (
      <div key={index} className="min-h-[1.75em] whitespace-pre">
        {parts}
        {left <= 0 && parts.length > 0 && count < total && <span className="caret" />}
      </div>
    )
  })
}

function CodeWindow() {
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? total : 0,
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let typed = 0
    let timer
    const step = () => {
      if (typed < total) {
        typed += 1
        setCount(typed)
        timer = setTimeout(step, 32)
      } else {
        timer = setTimeout(() => {
          typed = 0
          setCount(0)
          timer = setTimeout(step, 700)
        }, 4000)
      }
    }
    timer = setTimeout(step, 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#101a30] shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="ml-3 font-mono text-[11px] text-slate-400">pedidos.js</span>
      </div>
      <div className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.75] sm:text-[13px]">
        {renderLines(count)}
      </div>
    </div>
  )
}

export default CodeWindow
