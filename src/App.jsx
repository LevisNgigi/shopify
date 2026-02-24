import { FeatureHighlightsSection } from './components/sections/FeatureHighlightsSection'
import { SplitImageTextSection } from './components/sections/SplitImageTextSection'
import { sections } from './config/sectionsConfig'

/**
 * Section renderer — page builder style.
 * Renders sections from config; order and settings are data-driven (Shopify/SaaS).
 */
function SectionRenderer({ type, props }) {
  switch (type) {
    case 'featureHighlights':
      return <FeatureHighlightsSection {...props} />
    case 'split':
      return <SplitImageTextSection {...props} />
    default:
      return null
  }
}

export default function App() {
  return (
    <>
      <main>
        {sections.map((section, index) => (
          <SectionRenderer
            key={`${section.type}-${index}`}
            type={section.type}
            props={section.props}
          />
        ))}
      </main>
    </>
  )
}
