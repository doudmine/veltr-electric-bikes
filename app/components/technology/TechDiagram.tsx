const nodes = [
  { id: '01', title: 'Energy cell', text: 'Sealed, frame-integrated' },
  { id: '02', title: 'Control unit', text: 'Adaptive power delivery' },
  { id: '03', title: 'Drive system', text: 'Measured assistance' },
  { id: '04', title: 'Interface', text: 'Minimal, contextual readout' },
];

export function TechDiagram() {
  return (
    <div className="relative grid gap-3 border border-line bg-ink p-4 sm:p-8 md:grid-cols-4 md:gap-4">
      {nodes.map((node, index) => (
        <div key={node.id} className="relative border border-line-strong bg-surface p-5">
          <p className="font-mono text-xs text-lime">{node.id}</p>
          <h3 className="mt-4 font-display text-lg uppercase leading-tight text-warm-white">
            {node.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-grey">{node.text}</p>
          {index < nodes.length - 1 && (
            <span
              className="absolute -right-4 top-1/2 hidden h-px w-4 bg-lime md:block"
              aria-hidden="true"
            />
          )}
        </div>
      ))}
      <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey md:col-span-4">
        Fig. 02 — Conceptual signal path, illustrative
      </p>
    </div>
  );
}
