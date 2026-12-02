import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Compare regular, optional, and deferred prop loading behaviors.': 'Comparez le chargement des props ordinaires, optionnelles et différées.',
    'Regular Prop': 'Prop ordinaire',
    'Always included in the response. Available immediately.': 'Toujours incluse dans la réponse. Disponible immédiatement.',
    Status: 'Statut',
    Loaded: 'Chargée',
    Timestamp: 'Horodatage',
    'Optional Prop': 'Prop optionnelle',
    '<code>Inertia::optional()</code>. Only loaded when explicitly requested via partial reload.':
        '<code>Inertia::optional()</code>. Chargée uniquement sur demande explicite, par un rechargement partiel.',
    'Not loaded': 'Non chargée',
    'Generated At': 'Heure de génération',
    Contacts: 'Contacts',
    'Click "Load Optional Data" to fetch this prop.': 'Cliquez sur « Charger les données optionnelles » pour récupérer cette prop.',
    'Deferred Prop': 'Prop différée',
    '<code>Inertia::defer()</code>. Automatically loaded after the initial page render.':
        '<code>Inertia::defer()</code>. Chargée automatiquement après le premier rendu de la page.',
    'Loading...': 'Chargement...',
    'Total Contacts': 'Total des contacts',
    'Automatically loads after the initial page render...': 'Se charge automatiquement après le premier rendu de la page...',
    Controls: 'Commandes',
    'Trigger different reload strategies to see how each prop type behaves.':
        'Déclenchez différentes stratégies de rechargement pour voir comment se comporte chaque type de prop.',
    'Load Optional Data': 'Charger les données optionnelles',
    'Reload Regular Only': 'Recharger la prop ordinaire seule',
    'Reload All': 'Tout recharger',
    'Key Differences:': 'Différences clés :',
    '<strong>Regular</strong>: always resolved on full visits. Excluded from partial reloads unless explicitly requested.':
        '<strong>Ordinaire</strong> : toujours résolue lors des visites complètes. Exclue des rechargements partiels, sauf demande explicite.',
    "<strong>Optional</strong>: never resolved unless explicitly requested with <plain>only: ['optionalData']</plain>.":
        "<strong>Optionnelle</strong> : jamais résolue, sauf demande explicite avec <plain>only: ['optionalData']</plain>.",
    '<strong>Deferred</strong>: not included on initial load, but automatically fetched client-side after render.':
        '<strong>Différée</strong> : absente du chargement initial, mais récupérée automatiquement côté client après le rendu.',
};

export default fr;
