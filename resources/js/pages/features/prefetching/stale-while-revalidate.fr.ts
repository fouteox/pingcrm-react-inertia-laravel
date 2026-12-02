import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Stale While Revalidate': 'Stale While Revalidate',
    'SWR caching strategy. Serve stale data instantly while revalidating in the background.':
        'Stratégie de cache SWR. Les données périmées sont servies instantanément pendant leur revalidation en arrière-plan.',
    'SWR Link': 'Lien SWR',
    "<code>cacheFor={['10s', '20s']}</code>. Prefetched on mount. 10s fresh, then stale for up to 20s.":
        "<code>cacheFor={['10s', '20s']}</code>. Préchargé au montage. Frais pendant 10 s, puis périmé jusqu'à 20 s.",
    'Contacts (10s/20s SWR)': 'Contacts (SWR 10 s/20 s)',
    'Prefetched on mount. Within 10s, clicking navigates instantly from cache. Between 10-20s, stale data is served immediately and the page updates with fresh data. After 20s, the cache is gone.':
        'Préchargé au montage. Pendant les 10 premières secondes, un clic navigue instantanément depuis le cache. Entre 10 et 20 s, les données périmées sont servies tout de suite, puis la page se met à jour avec des données fraîches. Après 20 s, le cache a disparu.',
    'How SWR Works': 'Fonctionnement de SWR',
    'Pass a tuple to <code>cacheFor</code>: <code>[freshPeriod, stalePeriod]</code>.':
        'Passez un tuple à <code>cacheFor</code> : <code>[freshPeriod, stalePeriod]</code>.',
    '<strong>Fresh period</strong>: cached data is returned immediately, no request made.':
        '<strong>Période de fraîcheur</strong> : les données en cache sont renvoyées immédiatement, sans aucune requête.',
    '<strong>Stale period</strong>: stale cached data is served instantly for immediate navigation. The page updates with fresh data from the server response.':
        '<strong>Période de péremption</strong> : les données périmées du cache sont servies instantanément, pour une navigation immédiate. La page se met ensuite à jour avec les données fraîches de la réponse du serveur.',
    '<strong>Expired</strong>: cache is gone, a full server request happens.':
        '<strong>Expiré</strong> : le cache a disparu, une requête complète part vers le serveur.',
};

export default fr;
