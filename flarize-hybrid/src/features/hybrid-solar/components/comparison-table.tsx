import { Icon } from '@/ui/icon';
import type { ComparisonRow } from '../schemas/content.schema';

const CELL =
  'border-b border-n200 px-4 py-[18px] align-top transition-colors duration-200 ease-standard group-last/row:border-b-0 max-md:px-3.5 max-md:py-3 max-md:text-sm';

/** On-grid vs hybrid table; reflows into stacked cards on phones. */
export function ComparisonTable({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-card inset-ring inset-ring-n200 max-md:overflow-visible max-md:bg-transparent max-md:shadow-none max-md:inset-ring-0">
      <table className="w-full border-collapse text-left text-base max-md:block">
        <caption className="sr-only">On-grid solar compared with hybrid solar</caption>
        <thead className="max-md:block">
          <tr className="max-md:grid max-md:grid-cols-2 max-md:overflow-hidden max-md:rounded-t-2xl">
            <th scope="col" className={`${CELL} bg-n100 font-semibold text-ink max-md:hidden`}>
              What you get
            </th>
            <th scope="col" className={`${CELL} bg-n100 font-semibold text-ink`}>
              On-grid solar
            </th>
            <th scope="col" className={`${CELL} bg-green font-semibold text-white`}>
              Hybrid solar
            </th>
          </tr>
        </thead>
        <tbody className="max-md:block max-md:overflow-hidden max-md:rounded-b-2xl max-md:inset-ring max-md:inset-ring-n200">
          {rows.map((row) => (
            <tr key={row.id} className="group/row max-md:grid max-md:grid-cols-2">
              <th
                scope="row"
                className={`${CELL} w-[22%] font-semibold text-ink group-hover/row:bg-sand max-md:col-span-full max-md:w-auto max-md:border-b-0 max-md:bg-white max-md:pb-1`}
              >
                {row.feature}
              </th>
              <td className={`${CELL} w-[36%] text-n800 group-hover/row:bg-sand max-md:w-auto max-md:pt-1`}>
                {row.onGrid}
              </td>
              <td className={`${CELL} bg-leaf font-medium text-ink group-hover/row:bg-leaf-strong max-md:pt-1`}>
                <span className="flex items-start gap-2">
                  {row.isHybridYes ? <Icon name="tick" size={14} className="mt-1 text-green" /> : null}
                  {row.hybrid}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
