import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Per-visit event hooks passed as options to <code>router.visit()</code>, <code>router.post()</code>, etc.':
        "Hooks d'événements propres à une visite, passés en options à <code>router.visit()</code>, <code>router.post()</code>, etc.",
    'Trigger Callbacks': 'Déclencher des callbacks',
    'Each button demonstrates different visit callback behaviors.': 'Chaque bouton montre un comportement différent des callbacks de visite.',
    'Full Lifecycle': 'Cycle de vie complet',
    'Cancel via onBefore': 'Annuler via onBefore',
    'Cancel via Token': 'Annuler via le token',
    'Watch the event log to see the callback sequence.': "Regardez le journal des événements pour suivre l'enchaînement des callbacks.",
    'Available Callbacks': 'Callbacks disponibles',
    'All per-visit event hooks.': "Tous les hooks d'événements propres à une visite.",
    'Return false to cancel': 'Renvoyez false pour annuler',
    'Receive cancel token': "Reçoit le token d'annulation",
    'Request started': 'Requête démarrée',
    'Upload progress': "Progression de l'envoi",
    '2xx response': 'Réponse 2xx',
    '422 validation errors': 'Erreurs de validation 422',
    'Non-Inertia responses': 'Réponses non Inertia',
    'Network failures': 'Pannes réseau',
    'Visit was cancelled': 'Visite annulée',
    'Always runs last': "S'exécute toujours en dernier",
    'Click a button to see visit callbacks.': 'Cliquez sur un bouton pour voir les callbacks de visite.',
    'Code Example': 'Exemple de code',
    'visit is about to start': 'la visite va démarrer',
    'request started': 'requête démarrée',
    'response received': 'réponse reçue',
    'request completed': 'requête terminée',
    'returning false, visit cancelled!': 'renvoi de false, visite annulée !',
    'visit was cancelled': 'la visite a été annulée',
    'received cancel token': "token d'annulation reçu",
    'manual cancel': 'annulation manuelle',
    'called cancelToken.cancel()': 'cancelToken.cancel() appelé',
    'visit was cancelled via token': 'la visite a été annulée via le token',
    'finished after cancellation': "terminé après l'annulation",
};

export default fr;
