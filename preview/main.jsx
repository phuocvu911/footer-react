import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Footer } from '../src/components/Footer/Footer'

function Preview() {
  return (
    <Footer
      links={[
        { label: 'About', href: '#about' },
        { label: 'Privacy', href: '#privacy' },
        { label: 'Contact', href: '#contact' },
      ]}
      copyright="© 2026 Example Company"
    />
  )
}

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Preview root element was not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
