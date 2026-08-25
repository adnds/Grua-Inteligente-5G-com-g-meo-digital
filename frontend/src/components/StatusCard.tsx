interface StatusCardProps {
  label: string
  value: string | number
  unit?: string
  status?: 'normal' | 'warning' | 'critical'
  icon?: React.ReactNode
  sublabel?: string
}

export default function StatusCard({
  label,
  value,
  unit = '',
  status = 'normal',
  icon,
  sublabel,
}: StatusCardProps) {
  const statusColors = {
    normal: 'border-dark-700 bg-dark-800/50',
    warning: 'border-status-warning/50 bg-status-warning/5',
    critical: 'border-status-error/50 bg-status-error/5',
  }

  const textColors = {
    normal: 'text-primary-400',
    warning: 'text-status-warning',
    critical: 'text-status-error',
  }

  return (
    <div className={`card p-4 border ${statusColors[status]}`}>
      <div className="flex items-start justify-between mb-3">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {label}
        </label>
        {icon && <span className="text-lg">{icon}</span>}
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl font-bold ${textColors[status]}`}>
            {typeof value === 'number' ? value.toFixed(1) : value}
          </span>
          {unit && <span className="text-sm text-gray-400">{unit}</span>}
        </div>

        {sublabel && (
          <p className="text-xs text-gray-500">{sublabel}</p>
        )}
      </div>

      {/* Status Indicator */}
      <div className="mt-3 pt-3 border-t border-dark-700">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            status === 'normal'
              ? 'bg-status-success'
              : status === 'warning'
              ? 'bg-status-warning'
              : 'bg-status-error'
          }`}></div>
          <span className="text-xs text-gray-500">
            {status === 'normal'
              ? 'Normal'
              : status === 'warning'
              ? 'Atenção'
              : 'Crítico'}
          </span>
        </div>
      </div>
    </div>
  )
}
