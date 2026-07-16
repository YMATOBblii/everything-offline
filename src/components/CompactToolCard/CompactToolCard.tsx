type CompactToolCardProps = {
  title: string
  description?: string
  icon?: string
  starred?: boolean
}

export function CompactToolCard({ title, description, icon, starred }: CompactToolCardProps) {
  return (
    <a className="compact-tool" href="#">
      <span className="compact-icon" aria-hidden="true">{icon ?? '🔧'}</span>
      <div className="compact-body">
        <div className="compact-title">{title}</div>
        {description ? <div className="compact-meta">{description}</div> : null}
      </div>
      {starred ? <span className="compact-star" aria-hidden>★</span> : null}
    </a>
  )
}
