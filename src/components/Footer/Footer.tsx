// src/components/Footer/Footer.tsx
import type { HTMLAttributes } from 'react'
// @ts-expect-error CSS modules are resolved by the bundler; TypeScript may lack their ambient declaration.
import styles from './Footer.module.css'

export interface FooterLink {
    label: string
    href: string
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
    links?: FooterLink[]
    companyName?: string
}

export function Footer({ links = [], companyName, className, ...rest }: FooterProps) {
    const copyright = `© ${new Date().getFullYear()}${companyName ? ` ${companyName}` : ''}`

    return (
        <footer className={`${styles.footer} ${className ?? ''}`} {...rest}>
            {links.length > 0 && (
                <nav aria-label="Footer">
                    <ul className={styles.links}>
                        {links.map((link) => (
                            <li key={link.href}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
            <p className={styles.copyright}>{copyright}</p>
        </footer>
    )
}
