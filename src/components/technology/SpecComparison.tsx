import { useProducts } from '../../hooks/useProducts';

const labels = ['Estimated range', 'Motor', 'Battery', 'Weight'];

export function SpecComparison() {
  const { products, isLoading } = useProducts();
  const bicycles = products.filter((product) => product.productType !== 'Accessory');

  if (isLoading) {
    return <span className="label-mono text-muted-grey">Loading specifications…</span>;
  }

  return (
    <div className="overflow-x-auto border border-line">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <caption className="sr-only">Illustrative comparison of VÉLTR bicycle specifications</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="px-5 py-4 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-lime">
              Specification
            </th>
            {bicycles.map((product) => (
              <th
                key={product.id}
                scope="col"
                className="px-5 py-4 font-display text-sm uppercase text-warm-white"
              >
                {product.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label) => (
            <tr key={label} className="border-b border-line last:border-0">
              <th scope="row" className="px-5 py-4 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
                {label}
              </th>
              {bicycles.map((product) => (
                <td key={product.id} className="px-5 py-4 text-sm text-warm-white">
                  {product.specifications.find((spec) => spec.label === label)?.value ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
