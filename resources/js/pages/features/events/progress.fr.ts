import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Built-in progress indicator with configurable delay, color, and spinner.':
        'Indicateur de progression intégré, avec délai, couleur et spinner configurables.',
    'Trigger Progress': 'Déclencher la progression',
    'The progress bar appears after a configurable delay (default 250ms).':
        'La barre de progression apparaît après un délai configurable, de 250 ms par défaut.',
    'Slow Request (2s)': 'Requête lente (2 s)',
    'Normal Reload': 'Rechargement normal',
    'No Progress Bar': 'Sans barre de progression',
    'The slow request takes 2 seconds. Watch the progress bar at the top of the page.':
        'La requête lente dure 2 secondes. Regardez la barre de progression en haut de la page.',
    Configuration: 'Configuration',
    'Set in <code>createInertiaApp</code>.': 'À régler dans <code>createInertiaApp</code>.',
    'Per-Visit Control': 'Contrôle par visite',
    'Disable progress bar for specific visits.': 'Désactivez la barre de progression pour certaines visites.',
    'Disable per visit:': 'Désactiver pour une visite :',
    'Async visits:': 'Visites asynchrones :',
    'How It Works': 'Fonctionnement',
    'Visit starts. Delay timer begins (default 250ms)': 'La visite démarre. Le délai commence à courir, 250 ms par défaut',
    'If still loading after delay. Progress bar appears': 'Si le chargement dure encore après le délai, la barre de progression apparaît',
    'Bar trickles forward automatically (easing animation)': "La barre avance d'elle-même par petits pas, avec une animation adoucie",
    'Visit completes. Bar fills to 100% and fades out': "La visite se termine. La barre se remplit à 100 % puis s'efface",
};

export default fr;
