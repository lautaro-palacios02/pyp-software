const words = [
  'CRM', 'Gestión de clientes', 'Gestión de stock', 'Sistemas para talleres', 'Sistemas gastronómicos',
  'Gestión de reservas', 'Facturación', 'Control de pagos', 'Gestión documental', 'Alertas y vencimientos',
  'Dashboards', 'Reportes', 'Automatización administrativa',
]

function Row({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <li key={word} className="flex items-center whitespace-nowrap font-mono text-sm uppercase tracking-[0.12em]">
          <span className="px-6">{word}</span>
          <span className="size-1.5 bg-white/70" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

// Cinta de rubros: sólo translateX, se pausa con hover o foco
function Marquee() {
  return (
    <div className="marquee overflow-hidden bg-vermilion py-4 text-white" role="region" aria-label="Soluciones que desarrollamos">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}

export default Marquee
