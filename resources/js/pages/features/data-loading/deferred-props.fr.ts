import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Lazy-loaded props with skeleton fallbacks. Expensive data loads after the initial page render.':
        'Props chargées en différé, avec des squelettes en attendant. Les données coûteuses arrivent après le premier rendu de la page.',
    'Instant Prop': 'Prop immédiate',
    'Loaded immediately with the page response.': 'Chargée tout de suite, avec la réponse de la page.',
    'Deferred Stats': 'Statistiques différées',
    '<code>Inertia::defer()</code>. Default group, ~800ms delay.': "<code>Inertia::defer()</code>. Groupe par défaut, délai d'environ 800 ms.",
    'Total Contacts': 'Total des contacts',
    'Total Favorites': 'Total des favoris',
    'Heavy Data': 'Données lourdes',
    "<code>Inertia::defer(fn, 'heavy')</code>. Named group, ~1.5s delay.":
        "<code>Inertia::defer(fn, 'heavy')</code>. Groupe nommé, délai d'environ 1,5 s.",
    'Reloading Slot': 'Render prop reloading',
    'The <code>reloading</code> render prop lets you show stale data with a visual indicator while refreshing.':
        "La render prop <code>reloading</code> permet d'afficher les données périmées avec un indicateur visuel pendant le rafraîchissement.",
    'Reload Stats': 'Recharger les statistiques',
    'Total Contacts:': 'Total des contacts :',
    'Total Favorites:': 'Total des favoris :',
    'Refreshing...': 'Rafraîchissement...',
    'Rescued Deferred Prop': 'Prop différée secourue',
    '<code>Inertia::defer(fn, rescue: true)</code>. When the closure throws, the prop is marked rescued and the <code>rescue</code> prop renders instead of the fallback. Retry sends an <code>X-Force-Success</code> header so the server returns data instead of throwing.':
        "<code>Inertia::defer(fn, rescue: true)</code>. Quand la closure lève une exception, la prop est marquée comme secourue et la prop <code>rescue</code> s'affiche à la place du fallback. Réessayer envoie un en-tête <code>X-Force-Success</code> pour que le serveur renvoie des données au lieu de lever une exception.",
    'Failed to load report': 'Échec du chargement du rapport',
    'Server threw during deferred resolution.': 'Le serveur a levé une exception pendant la résolution différée.',
    'Retrying...': 'Nouvel essai...',
    Retry: 'Réessayer',
    'Report loaded': 'Rapport chargé',
    'Value:': 'Valeur :',
};

export default fr;
