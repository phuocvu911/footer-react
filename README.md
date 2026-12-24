# footer-react

![alt text](<Screenshot 2026-12-16 at 15.30.58.png>)

A reusable, customizable React footer component written in TypeScript.

## Preview

Install the dependencies:

```bash
vp install
```

Start the Vite development server:

```bash
vp dev
```

Open [http://localhost:5173/preview/](http://localhost:5173/preview/) to view the
footer preview. The page is defined in `preview/index.html` and rendered by
`preview/main.jsx`.

> `vp dev` starts the web server. `vp run dev` runs the package script, which
> watches and rebuilds the library instead.

## Usage

Import the component and provide footer links and an optional company name:

```tsx
import { Footer } from './src/components/Footer/Footer'

function App() {
    return (
        <Footer
            companyName="Acme Inc."
            links={[
                { label: 'About', href: '/about' },
                { label: 'Privacy', href: '/privacy' },
            ]}
        />
    )
}
```

`links` and `companyName` are optional. The footer displays the current year;
links are omitted when `links` is empty. Standard HTML footer attributes,
including `className`, can also be passed to the component.

## Project commands

```bash
vp test   # Run tests
vp check  # Lint, format, and type-check
vp pack   # Build the package
```
