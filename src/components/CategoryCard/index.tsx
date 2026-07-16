import { Link } from 'react-router-dom'

type CategoryCardProps = {
  icon: string
  name: string
  count: string
  to: string
}

export function CategoryCard({ icon, name, count, to }: CategoryCardProps) {
  return (
    <Link className="category-card" to={to}>
      <div className="category-left">
        <div className="category-icon-wrap">
          <span className="category-icon" aria-hidden="true">{icon}</span>
        </div>
        <div className="category-meta">
          <span className="category-name">{name}</span>
          <span className="category-count">{count}</span>
        </div>
      </div>
      <div className="category-arrow" aria-hidden>
        →
      </div>
    </Link>
  )
}
