/** Facts, one to a line: what it is, and its value at the end. `pairs`: two beside each other. */
export function Rows({ rows, pairs }: { rows: [label: string, value: string | number][]; pairs?: boolean }) {
  return (
    <dl className={`rows ${pairs ? "grid grid-cols-2 gap-x-8" : ""}`}>
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 py-2">
          <dt>{label}</dt>
          <dd className="text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
