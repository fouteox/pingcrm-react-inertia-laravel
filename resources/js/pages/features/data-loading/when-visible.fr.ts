import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Viewport-triggered data loading using <code>Inertia::optional()</code> + <code>&lt;WhenVisible&gt;</code>.':
        "Chargement des données déclenché par l'entrée dans la zone visible, avec <code>Inertia::optional()</code> + <code>&lt;WhenVisible&gt;</code>.",
    'How It Works': 'Fonctionnement',
    'Each section below uses <code>Inertia::optional()</code> on the server and <code>&lt;WhenVisible&gt;</code> on the client. Data is only fetched when the component scrolls into the viewport.':
        'Chaque section ci-dessous utilise <code>Inertia::optional()</code> côté serveur et <code>&lt;WhenVisible&gt;</code> côté client. Les données ne sont demandées que lorsque le composant entre dans la zone visible.',
    'Scroll down to trigger each section. Each has a simulated server delay.':
        'Faites défiler vers le bas pour déclencher chaque section. Chacune simule un délai côté serveur.',
    'Scroll down to trigger lazy loading': 'Faites défiler vers le bas pour déclencher le chargement à la demande',
    'Recent Contacts': 'Contacts récents',
    'Keep scrolling': 'Continuez à défiler',
    Statistics: 'Statistiques',
    'Loaded with <code>buffer={200}</code>. Starts loading 200px before visible.':
        'Chargées avec <code>buffer={200}</code>. Le chargement démarre 200 px avant que la section soit visible.',
    'Total Contacts:': 'Total des contacts :',
    'Generated:': 'Génération :',
    'Almost there': 'Vous y êtes presque',
    'Favorite Contacts': 'Contacts favoris',
    'No favorite contacts found.': 'Aucun contact favori trouvé.',
};

export default fr;
