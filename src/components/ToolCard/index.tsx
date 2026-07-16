type ToolCardProps = {
  title: string
  description: string
}

export function ToolCard({ title, description }: ToolCardProps) {
  return (
    <article className="tool-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
