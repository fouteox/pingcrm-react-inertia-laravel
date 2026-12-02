import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Automatic prefetching on mount, hover, and click. Open DevTools Network tab to observe prefetch requests.':
        "Préchargement automatique au montage, au survol et au clic. Ouvrez l'onglet Network des DevTools pour observer les requêtes de préchargement.",
    'Hover Prefetch (default)': 'Préchargement au survol (par défaut)',
    '<code>prefetch</code>. Prefetches after 75ms hover delay.': '<code>prefetch</code>. Précharge après 75 ms de survol.',
    Contacts: 'Contacts',
    'Hover over the link and watch the Network tab. Data loads before you click.':
        "Survolez le lien et observez l'onglet Network. Les données se chargent avant votre clic.",
    'Click Prefetch': 'Préchargement au clic',
    '<code>prefetch="click"</code>. Prefetches on mousedown, loads by the time click fires.':
        '<code>prefetch="click"</code>. Précharge dès le mousedown, pour que les données soient là quand le clic se déclenche.',
    Organizations: 'Organisations',
    'Data starts loading on mousedown. The page loads almost instantly.':
        "Le chargement des données commence dès le mousedown. La page s'affiche presque instantanément.",
    'Mount Prefetch': 'Préchargement au montage',
    '<code>prefetch="mount"</code>. Prefetches immediately when the component mounts.':
        '<code>prefetch="mount"</code>. Précharge immédiatement, au montage du composant.',
    'Create Contact': 'Créer un contact',
    "This link's page data was prefetched as soon as this page loaded.":
        'Les données de la page ciblée par ce lien ont été préchargées dès le chargement de cette page.',
    'Cache Duration': 'Durée du cache',
    '<code>cacheFor="10s"</code>. Controls how long prefetched data stays cached.':
        '<code>cacheFor="10s"</code>. Détermine combien de temps les données préchargées restent en cache.',
    'Dashboard (10s cache)': 'Tableau de bord (cache de 10 s)',
    'Hover to prefetch, then hover again after 10 seconds to see a new request in the Network tab. Default cache duration is 30 seconds.':
        "Survolez pour précharger, puis survolez de nouveau après 10 secondes pour voir une nouvelle requête dans l'onglet Network. Par défaut, le cache dure 30 secondes.",
};

export default fr;
