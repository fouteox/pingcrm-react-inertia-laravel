import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Server-side merge strategies with <code>Inertia::merge()</code>. New items are appended instead of replacing during partial reloads.':
        "Stratégies de fusion côté serveur avec <code>Inertia::merge()</code>. Lors des rechargements partiels, les nouveaux éléments s'ajoutent aux anciens au lieu de les remplacer.",
    Notifications: 'Notifications',
    '{{total}} total': '{{total}} au total',
    '<code>Inertia::merge()</code> appends new items to the existing array on each partial reload.':
        '<code>Inertia::merge()</code> ajoute les nouveaux éléments à la fin du tableau existant à chaque rechargement partiel.',
    'Add Notification': 'Ajouter une notification',
    Reset: 'Réinitialiser',
    'Click "Add Notification" to start appending.': 'Cliquez sur « Ajouter une notification » pour commencer à ajouter en fin de tableau.',
    Prepend: 'Ajout en tête',
    '<code>Inertia::merge([...])->prepend()</code> adds new items to the beginning of the array.':
        '<code>Inertia::merge([...])->prepend()</code> ajoute les nouveaux éléments au début du tableau.',
    'Log Activity': 'Consigner une activité',
    'Click "Log Activity" to start prepending.': 'Cliquez sur « Consigner une activité » pour commencer à ajouter en tête de tableau.',
    'matchOn (Dedup by ID)': 'matchOn (dédoublonnage par ID)',
    '{{loaded}} / 5 contacts': '{{loaded}} / 5 contacts',
    "<code>Inertia::merge([...])->matchOn('id')</code>. New items are appended and existing items are updated in place, all in a single merge.":
        "<code>Inertia::merge([...])->matchOn('id')</code>. Les nouveaux éléments sont ajoutés et les éléments existants mis à jour sur place, en une seule fusion.",
    'Fetch Next Contact': 'Récupérer le contact suivant',
    'ID:': 'ID :',
    'Click "Fetch Next Contact" to start loading.': 'Cliquez sur « Récupérer le contact suivant » pour commencer le chargement.',
    "Each fetch returns all known contacts with fresh timestamps plus one new contact. <plain>matchOn('id')</plain> handles both at once: new IDs are appended, existing IDs are updated in place (blue highlight). After 5 fetches the pool is full, so every fetch only updates.":
        "Chaque récupération renvoie tous les contacts connus avec un horodatage frais, plus un nouveau contact. <plain>matchOn('id')</plain> traite les deux cas d'un coup : les nouveaux ID sont ajoutés, les ID existants sont mis à jour sur place et surlignés en bleu. Après 5 récupérations la réserve est pleine, et chaque récupération ne fait plus que mettre à jour.",
};

export default fr;
