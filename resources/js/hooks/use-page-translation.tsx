import type { TOptions } from 'i18next';
import { cloneElement, useCallback, type ReactElement, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

/** Catalogue français d'une page : la clé est le texte anglais affiché par défaut. */
export type PageCatalog = Record<string, string>;

// Chaque catalogue a son propre espace de noms i18next, consulté avant le
// catalogue global, qui reste le repli : une page peut préciser un terme
// générique sans que son choix déborde sur les autres pages.
const PAGE_NAMESPACE_PREFIX = 'page-';
const GLOBAL_NAMESPACE = 'translation';

// Les clés sont des phrases : ni « . » ni « : » n'y séparent un chemin ou un espace de noms.
const NATURAL_LANGUAGE_KEYS = { keySeparator: false, nsSeparator: false } as const;

const DEFAULT_RICH_COMPONENTS: Record<string, ReactElement> = {
    code: <code className="text-xs" />,
    strong: <strong />,
};

const ENTITIES: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'", nbsp: ' ' };

/**
 * Forme canonique d'un texte, entités décodées. Un attribut JSX décode déjà
 * les siennes (`text="&lt;Link&gt;"` vaut `<Link>`), une chaîne TypeScript
 * non : sans cette étape, une même phrase donnerait deux clés selon l'endroit
 * où elle est écrite.
 */
export function canonical(text: string): string {
    return text.replace(/&(?:#(\d+)|#x([0-9a-fA-F]+)|([a-z]+));/g, (entity, decimal?: string, hex?: string, name?: string) => {
        if (decimal) {
            return String.fromCodePoint(Number(decimal));
        }

        if (hex) {
            return String.fromCodePoint(Number.parseInt(hex, 16));
        }

        return (name && ENTITIES[name]) ?? entity;
    });
}

type RegisteredCatalog = { namespace: string; resources: PageCatalog };

const registeredCatalogs = new WeakMap<PageCatalog, RegisteredCatalog>();
let registeredCatalogCount = 0;

function registered(catalog: PageCatalog): RegisteredCatalog {
    let result = registeredCatalogs.get(catalog);

    if (!result) {
        result = {
            namespace: `${PAGE_NAMESPACE_PREFIX}${registeredCatalogCount++}`,
            resources: Object.fromEntries(Object.entries(catalog).map(([english, french]) => [canonical(english), canonical(french)])),
        };
        registeredCatalogs.set(catalog, result);
    }

    return result;
}

/**
 * Traduction du corps d'une page d'exemple. Le catalogue vit à côté de la page
 * et voyage dans son chunk : il n'alourdit pas le catalogue global, embarqué
 * dans chaque premier chargement. L'enregistrement est idempotent et se fait
 * avant le premier `t()`, au rendu serveur comme à l'hydratation.
 */
export function usePageTranslation(french: PageCatalog) {
    const { i18n } = useTranslation();
    const { namespace, resources } = registered(french);

    i18n.addResourceBundle('fr', namespace, resources, true, true);

    // Identité stable d'un rendu à l'autre : `t` peut figurer dans les dépendances
    // d'un effet sans le relancer. Elle ne change qu'avec la langue.
    // La langue demandée, et non `resolvedLanguage` : celle-ci reste vide tant qu'aucun
    // catalogue global n'est chargé pour la langue, alors que celui de la page l'est déjà.
    const language = i18n.language ?? 'en';
    const t = useCallback(
        (text: string, options?: TOptions): string =>
            i18n.t(canonical(text), { lng: language, ns: [namespace, GLOBAL_NAMESPACE], ...NATURAL_LANGUAGE_KEYS, ...options }),
        [i18n, language, namespace],
    );

    return { t, language };
}

type RichFrame = { name: string | null; children: ReactNode[] };

/** Ajoute un nœud en fusionnant les textes voisins, pour ne pas multiplier les nœuds texte adjacents. */
function append(children: ReactNode[], ...nodes: ReactNode[]): void {
    for (const node of nodes) {
        const last = children.at(-1);

        if (typeof node === 'string' && typeof last === 'string') {
            children[children.length - 1] = last + node;
        } else {
            children.push(node);
        }
    }
}

/**
 * Transforme `Un <code>mot</code> en ligne` en nœuds React. Seules les balises
 * nommées dans `components` sont des éléments : tout autre chevron, comme
 * `<Link>` ou `->`, reste du texte.
 */
function renderRich(text: string, components: Record<string, ReactElement>): ReactNode[] {
    const names = Object.keys(components).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const stack: RichFrame[] = [{ name: null, children: [] }];
    let position = 0;
    let key = 0;

    for (const match of text.matchAll(new RegExp(`<(/?)(${names.join('|')})>`, 'g'))) {
        const [tag, closing, name] = match;
        const current = stack[stack.length - 1];

        if (match.index > position) {
            append(current.children, text.slice(position, match.index));
        }

        position = match.index + tag.length;

        if (!closing) {
            stack.push({ name, children: [] });
        } else if (current.name === name && stack.length > 1) {
            stack.pop();
            append(stack[stack.length - 1].children, cloneElement(components[name], { key: key++ }, ...current.children));
        } else {
            append(current.children, tag);
        }
    }

    if (position < text.length) {
        append(stack[stack.length - 1].children, text.slice(position));
    }

    // Une balise jamais refermée n'est pas un élément : elle redevient du texte.
    while (stack.length > 1) {
        const unclosed = stack.pop()!;

        append(stack[stack.length - 1].children, `<${unclosed.name}>`, ...unclosed.children);
    }

    return stack[0].children;
}

type RichProps = {
    /** Texte anglais avec ses balises, par exemple « The <code>rescue</code> prop renders instead. » */
    text: string;
    /** Éléments rendus pour les balises du texte. `code` et `strong` sont fournis par défaut. */
    components?: Record<string, ReactElement>;
    values?: Record<string, string | number>;
};

/**
 * Phrase traduite qui contient des éléments en ligne. À rendre sous un
 * composant qui a appelé `usePageTranslation`, pour que son catalogue soit
 * déjà enregistré. Faute de savoir de quel catalogue vient la phrase, elle est
 * cherchée dans tous ceux déjà enregistrés, du plus récent au plus ancien.
 */
export function Rich({ text, components, values }: RichProps) {
    const { i18n } = useTranslation();
    const pageNamespaces = Object.keys(i18n.getDataByLanguage('fr') ?? {})
        .filter((namespace) => namespace.startsWith(PAGE_NAMESPACE_PREFIX))
        .toReversed();
    const translated = i18n.t(canonical(text), { ns: [...pageNamespaces, GLOBAL_NAMESPACE], ...NATURAL_LANGUAGE_KEYS, ...values });

    return renderRich(translated, components ? { ...DEFAULT_RICH_COMPONENTS, ...components } : DEFAULT_RICH_COMPONENTS);
}
