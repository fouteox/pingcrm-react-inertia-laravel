import { expect, it } from 'vite-plus/test';
import { dedent } from '@/components/code-block';

it('removes the indentation shared by every line of a snippet', () => {
    const snippet = `
        router.visit('/url', {
            preserveScroll: true,
        })
    `;

    expect(dedent(snippet)).toBe("router.visit('/url', {\n    preserveScroll: true,\n})");
});

it('keeps blank lines and ignores them when measuring the indentation', () => {
    expect(dedent('    first\n\n      second\n')).toBe('first\n\n  second');
});

it('leaves a single-line snippet untouched', () => {
    expect(dedent('resetLayoutProps()')).toBe('resetLayoutProps()');
});
