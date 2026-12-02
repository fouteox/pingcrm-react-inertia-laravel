import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Props that resolve once and are remembered by the client. Navigate between pages to see the once prop persist while dynamic props change.':
        'Des props résolues une seule fois, puis mémorisées par le client. Naviguez entre les pages pour voir la prop à usage unique persister pendant que les props dynamiques changent.',
    'Navigate Between Pages': 'Naviguer entre les pages',
    'Page {{page}}': 'Page {{page}}',
    'Both pages return the same once props. Navigate between them to see once props remembered while dynamic props update. The server skips the callback entirely on subsequent visits.':
        "Les deux pages renvoient les mêmes props à usage unique. Naviguez de l'une à l'autre : les props à usage unique restent mémorisées, les props dynamiques se mettent à jour. Aux visites suivantes, le serveur n'exécute même plus le callback.",
    'Force Refresh Once Prop': 'Forcer le rafraîchissement de la prop à usage unique',
    'Navigate to Page {{page}} and back. The <strong>once prop</strong> keeps its original timestamp, the <strong>dynamic prop</strong> updates.':
        "Allez sur la page {{page}}, puis revenez. La <strong>prop à usage unique</strong> garde son horodatage d'origine, la <strong>prop dynamique</strong> se met à jour.",
    "<strong>Force Refresh</strong> uses <plain>router.reload({ only: ['staticData', 'expiringData'] })</plain> to explicitly re-resolve once props.":
        "<strong>Forcer le rafraîchissement</strong> appelle <plain>router.reload({ only: ['staticData', 'expiringData'] })</plain> pour demander explicitement une nouvelle résolution des props à usage unique.",
    '<strong>.fresh()</strong> re-evaluates on every visit. <strong>.until(5s)</strong> remembers for 5 seconds.':
        '<strong>.fresh()</strong> réévalue à chaque visite. <strong>.until(5s)</strong> mémorise pendant 5 secondes.',
    'Once Prop': 'Prop à usage unique',
    '<code>Inertia::once(fn () =&gt; ...)</code>. Resolved on first load, remembered across navigations.':
        "<code>Inertia::once(fn () =&gt; ...)</code>. Résolue au premier chargement, mémorisée d'une navigation à l'autre.",
    'Generated At': 'Heure de génération',
    'Random ID': 'ID aléatoire',
    'Dynamic Prop': 'Prop dynamique',
    'Regular prop, re-evaluated on every visit.': 'Prop ordinaire, réévaluée à chaque visite.',
    Timestamp: 'Horodatage',
    'Random Number': 'Nombre aléatoire',
    '<code>Inertia::once(...)-&gt;fresh()</code>. Forces re-evaluation on every visit.':
        '<code>Inertia::once(...)-&gt;fresh()</code>. Force la réévaluation à chaque visite.',
    'N/A': 'N/D',
    Value: 'Valeur',
    'Changes on every visit because <plain>.fresh()</plain> forces re-resolution.':
        'Change à chaque visite, car <plain>.fresh()</plain> force une nouvelle résolution.',
    '<code>Inertia::once(...)-&gt;until(now()-&gt;addSeconds(5))</code>. Remembered for 5 seconds, then re-evaluated on the next visit.':
        '<code>Inertia::once(...)-&gt;until(now()-&gt;addSeconds(5))</code>. Mémorisée pendant 5 secondes, puis réévaluée à la visite suivante.',
    'Cached for 5 seconds. After expiry, the next visit re-evaluates the callback.':
        'Mise en cache pendant 5 secondes. Après expiration, la visite suivante réévalue le callback.',
    "<code>Inertia::once(...)-&gt;as('shared-once-key')</code>. Custom storage key for cross-page sharing.":
        "<code>Inertia::once(...)-&gt;as('shared-once-key')</code>. Clé de stockage personnalisée, pour un partage entre pages.",
    'Multiple pages can share cached data under the same custom key, even if their prop names differ.':
        'Plusieurs pages peuvent partager des données en cache sous la même clé personnalisée, même si leurs props portent des noms différents.',
    'Fluent API': 'API fluide',
};

export default fr;
