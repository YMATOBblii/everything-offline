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
      <span className="category-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="category-name">{name}</span>
      <span className="category-count">{count}</span>
    </Link>
  )
}
