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
            companyName="Hoang Oy Ab"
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
