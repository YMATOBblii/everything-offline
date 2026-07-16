import '../../App.css'
import { CategoryCard } from '../../components/CategoryCard'
import { SearchBar } from '../../components/SearchBar'
import { Section } from '../../components/Section'
import { ToolCard } from '../../components/ToolCard'

const categories = [
  { icon: '🖼️', name: 'Images', count: '12 tools', to: '/images' },
  { icon: '📄', name: 'PDF', count: '8 tools', to: '/pdf' },
  { icon: '📝', name: 'Text', count: '10 tools', to: '/text' },
  { icon: '💻', name: 'Developer', count: '15 tools', to: '/developer' },
  { icon: '🗜️', name: 'Archive', count: '6 tools', to: '/archive' },
  { icon: '🎧', name: 'Audio', count: '7 tools', to: '/audio' },
  { icon: '🎬', name: 'Video', count: '5 tools', to: '/video' },
]

const recentTools = [
  { title: 'Image Compress', description: 'Reduce file size locally.' },
  { title: 'PDF Split', description: 'Break large files into smaller parts.' },
]

const favorites = [
  { title: 'Text Cleaner', description: 'Trim and normalize content.' },
]

const pinnedTools = [
  { title: 'Archive Builder', description: 'Create offline bundles quickly.' },
]

const quickActions = [
  { title: 'New Workspace', description: 'Start from a fresh local project.' },
]

export function HomePage() {
  return (
    <div className="home-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Everything Offline</p>
          <h1>Offline-first tools. Private by default.</h1>
          <p className="hero-subtitle">
            A calm desktop-style workspace for local processing and private file work.
          </p>
        </div>

        <SearchBar />
      </section>

      <section className="categories-section">
        <div className="section-heading">
          <h2>Browse tools</h2>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              icon={category.icon}
              name={category.name}
              count={category.count}
              to={category.to}
            />
          ))}
        </div>
      </section>

      <Section title="Recent Tools">
        <div className="tool-grid">
          {recentTools.map((tool) => (
            <ToolCard key={tool.title} title={tool.title} description={tool.description} />
          ))}
        </div>
      </Section>

      <Section title="Favorites">
        <div className="tool-grid">
          {favorites.map((tool) => (
            <ToolCard key={tool.title} title={tool.title} description={tool.description} />
          ))}
        </div>
      </Section>

      <Section title="Pinned Tools">
        <div className="tool-grid">
          {pinnedTools.map((tool) => (
            <ToolCard key={tool.title} title={tool.title} description={tool.description} />
          ))}
        </div>
      </Section>

      <Section title="Quick Actions">
        <div className="tool-grid">
          {quickActions.map((tool) => (
            <ToolCard key={tool.title} title={tool.title} description={tool.description} />
          ))}
        </div>
      </Section>
    </div>
  )
}
