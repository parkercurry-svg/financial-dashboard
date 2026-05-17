type MetricCardProps = {
  title: string
  value: string
  subtitle?: string
}

export default function MetricCard({
  title,
  value,
  subtitle,
}: MetricCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
      <div className="text-zinc-400 text-sm">
        {title}
      </div>

      <div className="text-4xl font-bold mt-4">
        {value}
      </div>

      {subtitle && (
        <div className="text-sm text-emerald-400 mt-3">
          {subtitle}
        </div>
      )}
    </div>
  )
}