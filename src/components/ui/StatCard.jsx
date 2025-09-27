export default function StatCard({ label, value, className = "" }) {
  return (
    <div className={`space-y-1 ${className}`.trim()}>
      <dt className="text-xs font-medium uppercase tracking-widest text-peach">
        {label}
      </dt>
      <dd className="text-2xl font-semibold text-navy dark:text-white">
        {value}
      </dd>
    </div>
  );
}
