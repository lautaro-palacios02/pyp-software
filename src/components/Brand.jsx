function Brand({ compact = false }) {
  return (
    <a href="/#inicio" className="group inline-flex items-center gap-3 rounded-md" aria-label="PYP Software, volver al inicio">
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-lg bg-paper text-[11px] font-black tracking-[-0.06em] text-ink">
        PYP
        <span className="absolute bottom-0 left-0 h-[3px] w-full bg-vermilion" />
      </span>
      <span className={compact ? 'sr-only' : 'flex flex-col leading-none'}>
        <span className="text-[15px] font-bold tracking-tight text-white">PYP</span>
        <span className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-slate-300">Software</span>
      </span>
    </a>
  )
}

export default Brand
