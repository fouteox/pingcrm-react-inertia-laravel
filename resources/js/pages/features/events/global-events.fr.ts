import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Router event system with <code>router.on()</code>. Fires on every Inertia request.':
        "Système d'événements du routeur, avec <code>router.on()</code>. Il se déclenche à chaque requête Inertia.",
    'Trigger Events': 'Déclencher des événements',
    'Perform actions and watch the event log update in real time.':
        'Lancez des actions et regardez le journal des événements se mettre à jour en temps réel.',
    'Reload Page': 'Recharger la page',
    'POST Action': 'Action POST',
    'Visit With Query': 'Visite avec paramètre de requête',
    'Navigate Away': 'Quitter la page',
    'Each action triggers a sequence of events: before → start → success/error → finish → navigate. The progress event only fires during file uploads.':
        "Chaque action déclenche une suite d'événements : before → start → success/error → finish → navigate. L'événement progress ne se déclenche que pendant un envoi de fichier.",
    "The navigate event's <plain>detail.type</plain> tells you how the page was reached: <plain>initial</plain> on page load, <plain>visit</plain> for visits that add a history entry, and <plain>history</plain> for back and forward.":
        "Le <plain>detail.type</plain> de l'événement navigate indique comment la page a été atteinte : <plain>initial</plain> au chargement de la page, <plain>visit</plain> pour les visites qui ajoutent une entrée à l'historique, et <plain>history</plain> pour les retours en arrière et en avant.",
    'Cleanup:': 'Nettoyage :',
    'Available Events': 'Événements disponibles',
    'All events fired by the Inertia router.': 'Tous les événements émis par le routeur Inertia.',
    'Events captured by <code>router.on()</code> listeners registered on this page.':
        'Événements captés par les écouteurs <code>router.on()</code> enregistrés sur cette page.',
    'Trigger an action to see events.': 'Déclenchez une action pour voir les événements.',
};

export default fr;
