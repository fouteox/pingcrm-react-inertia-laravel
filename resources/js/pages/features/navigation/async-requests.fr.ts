import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Request queuing behavior. Sync (default) vs async concurrent requests.':
        'Comportement de la mise en file des requêtes. Requêtes synchrones (par défaut) face aux requêtes asynchrones concurrentes.',
    'Synchronous (Default)': 'Synchrone (par défaut)',
    'Each new request cancels any in-flight request. Click rapidly to see cancellation.':
        "Chaque nouvelle requête annule celle qui est en cours. Cliquez rapidement pour voir l'annulation.",
    'Send Sync Request': 'Envoyer une requête synchrone',
    'Click multiple times quickly. Previous requests get cancelled.': 'Cliquez plusieurs fois, rapidement. Les requêtes précédentes sont annulées.',
    'Async (Concurrent)': 'Asynchrone (concurrent)',
    'With <code>async: true</code>, requests run concurrently without cancelling each other.':
        "Avec <code>async: true</code>, les requêtes s'exécutent en parallèle sans s'annuler entre elles.",
    'Send Async Request': 'Envoyer une requête asynchrone',
    'Click multiple times. All requests complete independently.': 'Cliquez plusieurs fois. Toutes les requêtes aboutissent indépendamment.',
    'Cancel Token': "Token d'annulation",
    'Use <code>onCancelToken</code> to manually cancel a specific request.':
        'Utilisez <code>onCancelToken</code> pour annuler manuellement une requête précise.',
    'Send Slow Request (2s)': 'Envoyer une requête lente (2 s)',
    'Start a slow request, then cancel it before it completes.': "Lancez une requête lente, puis annulez-la avant qu'elle ne se termine.",
    'Server Response': 'Réponse du serveur',
    'Timestamp:': 'Horodatage :',
    'Request Log': 'Journal des requêtes',
    Clear: 'Effacer',
    'Click buttons above to see request flow.': 'Cliquez sur les boutons ci-dessus pour voir le déroulement des requêtes.',
    '[#{{id}}] Sending SYNC request...': "[#{{id}}] Envoi d'une requête SYNCHRONE...",
    '[#{{id}}] Started': '[#{{id}}] Démarrée',
    '[#{{id}}] Completed': '[#{{id}}] Terminée',
    '[#{{id}}] Cancelled (replaced by newer request)': '[#{{id}}] Annulée (remplacée par une requête plus récente)',
    '[#{{id}}] Sending ASYNC request...': "[#{{id}}] Envoi d'une requête ASYNCHRONE...",
    '[#{{id}}] Started (async)': '[#{{id}}] Démarrée (asynchrone)',
    '[#{{id}}] Completed (async)': '[#{{id}}] Terminée (asynchrone)',
    '[#{{id}}] Sending cancellable request (2s delay)...': "[#{{id}}] Envoi d'une requête annulable (délai de 2 s)...",
    '[#{{id}}] Started (cancellable)': '[#{{id}}] Démarrée (annulable)',
    '[#{{id}}] Cancelled by user': "[#{{id}}] Annulée par l'utilisateur",
    'No active cancellable request': 'Aucune requête annulable en cours',
    Cancelled: 'Annulée',
    Completed: 'Terminée',
};

export default fr;
