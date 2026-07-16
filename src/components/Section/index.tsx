type SectionProps = {
  title: string
  children: React.ReactNode
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="section-block">
      <div className="section-heading">
        <h2>{title}</h2>
      </div>
      <div className="section-content">{children}</div>
    </section>
  )
}
