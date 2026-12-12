function SectionHeader({ eyebrow, title, description, align = 'left', dark = false }) {
  const centered = align === 'center'
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className={`eyebrow mb-4 ${dark ? '!text-[#ffb59f]' : ''}`}>{eyebrow}</p>}
      <h2 data-split className={`text-balance text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] ${dark ? 'text-paper' : 'text-ink'}`}>
        {title}
      </h2>
      {description && <p className={`mt-5 text-pretty text-base leading-7 sm:text-lg ${dark ? 'text-slate-300' : 'text-ink/75'}`}>{description}</p>}
    </div>
  )
}

export default SectionHeader
