import { renderToString } from 'react-dom/server';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vite-plus/test';
import { canonical, Rich, usePageTranslation, type PageCatalog } from '@/hooks/use-page-translation';
import { initI18n } from '@/i18n';

const catalogs = import.meta.glob<{ default: PageCatalog }>('../**/*.fr.ts', { eager: true });

const tagsOf = (text: string) => (canonical(text).match(/<\/?[a-zA-Z]\w*>/g) ?? []).toSorted();
const variablesOf = (text: string) => (text.match(/\{\{\s*\w+\s*\}\}/g) ?? []).map((variable) => variable.replace(/\s/g, '')).toSorted();

describe('French page catalogs', () => {
    it('finds the catalogs of the feature pages', () => {
        expect(Object.keys(catalogs).length).toBeGreaterThan(50);
    });

    it.each(Object.entries(catalogs))('%s keeps the tags and variables of its English keys', (_path, module) => {
        for (const [english, french] of Object.entries(module.default)) {
            expect(french.trim(), `empty translation for "${english}"`).not.toBe('');
            expect(tagsOf(french), `tags differ for "${english}"`).toEqual(tagsOf(english));
            expect(variablesOf(french), `variables differ for "${english}"`).toEqual(variablesOf(english));
            expect(french, `dash in the translation of "${english}"`).not.toMatch(/[—–]/);
        }
    });
});

describe('canonical', () => {
    it('decodes the entities a JSX attribute would already have decoded', () => {
        expect(canonical('&lt;Link&gt; &amp; &quot;x&quot; &#39;y&#x27; &unknown;')).toBe('<Link> & "x" \'y\' &unknown;');
    });
});

describe('usePageTranslation', () => {
    const catalog: PageCatalog = {
        'Demo Form': 'Formulaire de démonstration',
        'Step 2. Done: {{count}} files': 'Étape 2. Terminé : {{count}} fichiers',
        'The <code>rescue</code> prop renders <strong>instead</strong> of &lt;Deferred&gt;.':
            "La prop <code>rescue</code> s'affiche <strong>à la place</strong> de &lt;Deferred&gt;.",
        'Returns <code>Inertia::flash()->back()</code> to <Link>.': 'Renvoie <code>Inertia::flash()->back()</code> vers <Link>.',
        'An <em>unknown</em> tag and an unclosed <code>one.': 'Une balise <em>inconnue</em> et une <code>non refermée.',
        Dashboard: 'Accueil de la page',
    };

    function Page() {
        const { t } = usePageTranslation(catalog);

        return (
            <>
                <h2>{t('Demo Form')}</h2>
                <p>{t('Step 2. Done: {{count}} files', { count: 3 })}</p>
                <p>
                    <Rich text="The <code>rescue</code> prop renders <strong>instead</strong> of &lt;Deferred&gt;." />
                </p>
                <p>
                    <Rich text={'Returns <code>Inertia::flash()->back()</code> to &lt;Link&gt;.'} />
                </p>
                <p>
                    <Rich text="An <em>unknown</em> tag and an unclosed <code>one." />
                </p>
                <span>{t('Dashboard')}</span>
                <em>{t('Reverb Demo')}</em>
                <i>{t('Not in any catalog.')}</i>
            </>
        );
    }

    const render = (locale: string) =>
        renderToString(
            <I18nextProvider i18n={initI18n(locale, { fr: { translation: { 'Reverb Demo': 'Démo de Reverb', Dashboard: 'Tableau de bord' } } })}>
                <Page />
            </I18nextProvider>,
        );

    it('renders the English keys untouched in English', () => {
        const html = render('en');

        expect(html).toContain('<h2>Demo Form</h2>');
        expect(html).toContain('<p>Step 2. Done: 3 files</p>');
        expect(html).toContain('The <code class="text-xs">rescue</code> prop renders <strong>instead</strong> of &lt;Deferred&gt;.');
        expect(html).toContain('Returns <code class="text-xs">Inertia::flash()-&gt;back()</code> to &lt;Link&gt;.');
        expect(html).toContain('An &lt;em&gt;unknown&lt;/em&gt; tag and an unclosed &lt;code&gt;one.');
        expect(html).toContain('<i>Not in any catalog.</i>');
    });

    it('renders the page catalog in French, sentences with dots and colons included', () => {
        const html = render('fr');

        expect(html).toContain('<h2>Formulaire de démonstration</h2>');
        expect(html).toContain('<p>Étape 2. Terminé : 3 fichiers</p>');
        expect(html).toContain('La prop <code class="text-xs">rescue</code> s&#x27;affiche <strong>à la place</strong> de &lt;Deferred&gt;.');
        expect(html).toContain('Renvoie <code class="text-xs">Inertia::flash()-&gt;back()</code> vers &lt;Link&gt;.');
        expect(html).toContain('Une balise &lt;em&gt;inconnue&lt;/em&gt; et une &lt;code&gt;non refermée.');
    });

    it('keeps the choice of one catalog out of the others', () => {
        const other: PageCatalog = { 'Reverb Demo': 'Autre page' };

        function Both() {
            const { t } = usePageTranslation(other);

            return (
                <>
                    <b>{t('Reverb Demo')}</b>
                    <Page />
                </>
            );
        }

        const html = renderToString(
            <I18nextProvider i18n={initI18n('fr', { fr: { translation: { 'Reverb Demo': 'Démo de Reverb' } } })}>
                <Both />
            </I18nextProvider>,
        );

        expect(html).toContain('<b>Autre page</b>');
        expect(html).toContain('<em>Démo de Reverb</em>');
    });

    it('exposes the language so a page can follow its plural rules', () => {
        function Votes({ count }: { count: number }) {
            const { t, language } = usePageTranslation({ vote: 'vote', votes: 'votes' });

            return (
                <u>
                    {count} {new Intl.PluralRules(language).select(count) === 'one' ? t('vote') : t('votes')}
                </u>
            );
        }

        const votes = (locale: string, count: number) =>
            renderToString(
                <I18nextProvider i18n={initI18n(locale, {})}>
                    <Votes count={count} />
                </I18nextProvider>,
            ).replaceAll('<!-- -->', '');

        expect(votes('en', 0)).toBe('<u>0 votes</u>');
        expect(votes('en', 1)).toBe('<u>1 vote</u>');
        expect(votes('fr', 0)).toBe('<u>0 vote</u>');
        expect(votes('fr', 1)).toBe('<u>1 vote</u>');
        expect(votes('fr', 2)).toBe('<u>2 votes</u>');
    });

    it('prefers the page catalog and falls back to the global one, then to the key', () => {
        const html = render('fr');

        expect(html).toContain('<span>Accueil de la page</span>');
        expect(html).toContain('<em>Démo de Reverb</em>');
        expect(html).toContain('<i>Not in any catalog.</i>');
    });
});
