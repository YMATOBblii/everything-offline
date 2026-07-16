type QuickActionCardProps = {
  title: string
  subtitle?: string
  variant?: 'purple' | 'red' | 'yellow' | 'blue'
}

export function QuickActionCard({ title, subtitle, variant = 'purple' }: QuickActionCardProps) {
  return (
    <div className={`quick-action qa-${variant}`} role="button">
      <div className="quick-action-inner">
        <div className="quick-action-title">{title}</div>
        {subtitle ? <div className="quick-action-sub">{subtitle}</div> : null}
      </div>
    </div>
  )
}
