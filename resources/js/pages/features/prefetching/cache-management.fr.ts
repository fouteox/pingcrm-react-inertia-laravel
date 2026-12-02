import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Tag-based cache system with targeted invalidation.': 'Système de cache à base de tags, avec invalidation ciblée.',
    'Cache Tags': 'Tags de cache',
    'Tag prefetched data with <code>cacheTags</code> for targeted invalidation.':
        'Associez des tags aux données préchargées avec <code>cacheTags</code> pour une invalidation ciblée.',
    'Tagged Links': 'Liens tagués',
    Contacts: 'Contacts',
    Organizations: 'Organisations',
    Dashboard: 'Tableau de bord',
    'Hover to prefetch, then use the invalidation buttons to flush by tag.':
        "Survolez pour précharger, puis utilisez les boutons d'invalidation pour vider le cache par tag.",
    Invalidation: 'Invalidation',
    'Flush cached data by tag or flush all.': 'Videz les données en cache par tag, ou videz tout.',
    'Flush by Tag': 'Vider par tag',
    'Flush "{{tag}}"': 'Vider « {{tag}} »',
    'Flush All': 'Tout vider',
    'Flush All Cache': 'Vider tout le cache',
    "<strong>Tip:</strong> Forms can auto-invalidate cache on submission with <plain>invalidateCacheTags={['tag']}</plain>.":
        "<strong>Astuce :</strong> les formulaires peuvent invalider le cache automatiquement à l'envoi avec <plain>invalidateCacheTags={['tag']}</plain>.",
};

export default fr;
