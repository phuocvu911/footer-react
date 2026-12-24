import { describe, expect, it } from 'vitest'
import { Footer } from '../../index.ts'

describe('Footer', () => {
    it('renders a footer and forwards standard HTML attributes', () => {
        const element = Footer({ id: 'site-footer', className: 'custom-footer' })

        expect(element.type).toBe('footer')
        expect(element.props.id).toBe('site-footer')
        expect(element.props.className).toContain('custom-footer')
    })
})
