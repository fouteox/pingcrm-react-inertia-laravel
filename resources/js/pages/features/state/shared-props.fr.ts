import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Global data shared across all pages via <code>HandleInertiaRequests</code> middleware.':
        'Données globales partagées entre toutes les pages par le middleware <code>HandleInertiaRequests</code>.',
    'Current Shared Props': 'Props partagées actuelles',
    'Accessed via <code>usePage()</code>. Available on every page without explicitly passing them.':
        'Accessibles via <code>usePage()</code>. Disponibles sur chaque page, sans avoir à les passer explicitement.',
    'Auth User': 'Utilisateur authentifié',
    'User Email': "E-mail de l'utilisateur",
    Locale: 'Langue',
    'Sidebar Open': 'Barre latérale ouverte',
    'Query Method': 'Méthode QUERY',
    Translations: 'Traductions',
    '{{count}} keys': '{{count}} clés',
    Errors: 'Erreurs',
    '<plain>translations</plain> carries the full catalog on the first page load only. Inertia visits receive <plain>null</plain>.':
        "<plain>translations</plain> ne transporte le catalogue complet qu'au premier chargement de page. Les visites Inertia reçoivent <plain>null</plain>.",
    'usePage() Data': 'Données de usePage()',
    'The full <code>usePage()</code> object includes props, url, component, and more.':
        "L'objet <code>usePage()</code> complet contient props, url, component et d'autres propriétés.",
    Component: 'Composant',
    Version: 'Version',
    'Server Configuration': 'Configuration côté serveur',
    'How shared props are defined in the HandleInertiaRequests middleware.':
        'Comment les props partagées sont définies dans le middleware HandleInertiaRequests.',
};

export default fr;
