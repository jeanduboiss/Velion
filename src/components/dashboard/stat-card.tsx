interface MetricItem {
  label: string
  value: string | number
}

interface InlineMetricsProps {
  metrics: MetricItem[]
}

export function InlineMetrics({ metrics }: InlineMetricsProps) {
  return (
    <div className="flex items-baseline gap-0 py-6">
      {metrics.map((metric, i) => (
        <div key={metric.label} className="flex items-baseline gap-0">
          {i > 0 && (
            <div className="mx-6 h-8 w-px bg-white/[0.06] self-center" />
          )}
          <div className="flex flex-col gap-1">
            <span className="font-title text-3xl md:text-4xl font-black tracking-tight text-white leading-none">
              {metric.value}
            </span>
            <span className="text-xs text-white/30 uppercase tracking-wider">
              {metric.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

// Keep backward compat export name
export { InlineMetrics as StatCard }
