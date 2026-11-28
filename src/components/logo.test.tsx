import { describe, expect, it } from 'vitest';
import { Logo } from '@/components/logo';
import { render, screen } from '@/test/test-utils';

describe('Logo', () => {
    it('should name the image Charter and draw the wordmark when the lockup renders', () => {
        render(<Logo />);

        const logo = screen.getByRole('img', { name: 'Charter' });
        expect(logo.querySelector('path[fill="currentColor"]')).not.toBeNull();
        expect(logo.getAttribute('viewBox')).not.toBe('0 0 64 64');
    });

    it('should draw only the square tile when the mark variant renders', () => {
        render(<Logo variant='mark' />);

        const logo = screen.getByRole('img', { name: 'Charter' });
        expect(logo.getAttribute('viewBox')).toBe('0 0 64 64');
        expect(logo.querySelector('path[fill="currentColor"]')).toBeNull();
    });

    it('should give each logo its own gradient when two render on one page', () => {
        render(
            <>
                <Logo />
                <Logo variant='mark' />
            </>,
        );

        const ids = [...document.querySelectorAll('linearGradient')].map((node) => node.id);
        expect(new Set(ids).size).toBe(2);
    });
});
