type CategoryCardProps = {
  icon: string
  name: string
  count: string
}

export function CategoryCard({ icon, name, count }: CategoryCardProps) {
  return (
    <button className="category-card" type="button">
      <span className="category-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="category-name">{name}</span>
      <span className="category-count">{count}</span>
    </button>
  )
}
