import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Auto, manual, and manual-after modes using <code>Inertia::scroll()</code> with pagination.':
        'Modes automatique, manuel et manuel après N pages, avec <code>Inertia::scroll()</code> et la pagination.',
    'Scroll Mode': 'Mode de défilement',
    'Switch between InfiniteScroll modes. The list below updates accordingly.':
        "Passez d'un mode d'InfiniteScroll à l'autre. La liste ci-dessous suit le mode choisi.",
    'Auto (default)': 'Auto (par défaut)',
    Manual: 'Manuel',
    'Manual After 2 Pages': 'Manuel après 2 pages',
    'Reset on Filter': 'Réinitialisation au filtrage',
    'Auto Mode': 'Mode automatique',
    'Loads more items automatically as you scroll near the bottom. The buffer (200px) triggers loading before you reach the end for a smoother experience.':
        "Charge la suite automatiquement quand vous approchez du bas de la liste. Le buffer de 200 px déclenche le chargement avant que vous n'atteigniez la fin, pour un défilement sans à-coups.",
    'Manual Mode': 'Mode manuel',
    'Click the button to load more items. No automatic loading.': 'Cliquez sur le bouton pour charger la suite. Aucun chargement automatique.',
    'No more contacts.': 'Plus aucun contact à charger.',
    'Auto-loads for the first 2 pages, then switches to a manual button.':
        'Charge automatiquement les 2 premières pages, puis passe à un bouton manuel.',
    'Reset on Filter Change': 'Réinitialisation au changement de filtre',
    "Use <code>reset: ['contacts']</code> to clear loaded pages when filters change.":
        "Utilisez <code>reset: ['contacts']</code> pour vider les pages déjà chargées quand les filtres changent.",
    'Show favorites only': 'Afficher uniquement les favoris',
    Code: 'Code',
    'Without <plain>reset</plain>, new filtered results would merge with stale pages.':
        'Sans <plain>reset</plain>, les nouveaux résultats filtrés fusionneraient avec les pages périmées.',
    'Loading more contacts...': 'Chargement des contacts suivants...',
    'Loading...': 'Chargement...',
    'Load More': 'Charger la suite',
};

export default fr;
