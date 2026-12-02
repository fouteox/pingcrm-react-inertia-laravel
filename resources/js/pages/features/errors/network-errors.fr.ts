import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Intercepted network error, default behavior prevented': 'Erreur réseau interceptée, comportement par défaut empêché',
    'Network error intercepted. Default behavior was prevented.': "Erreur réseau interceptée. Le comportement par défaut n'a pas eu lieu.",
    'Global networkError listener removed': 'Écouteur global networkError retiré',
    'Global networkError listener registered': 'Écouteur global networkError enregistré',
    "Handle network failures with <code>onNetworkError</code> callback and <code>router.on('networkError')</code>.":
        "Gérez les pannes réseau avec le callback <code>onNetworkError</code> et <code>router.on('networkError')</code>.",
    'When Network Errors Occur': 'Quand surviennent les erreurs réseau',
    'Network errors fire when a request fails due to connectivity issues or when page component resolution fails.':
        "Une erreur réseau se déclenche quand une requête échoue à cause d'un problème de connectivité, ou quand la résolution du composant de page échoue.",
    'Common causes of network errors:': 'Causes fréquentes des erreurs réseau :',
    'No internet connection': 'Pas de connexion Internet',
    'DNS resolution failure': 'Échec de la résolution DNS',
    'Server unreachable / timeout': 'Serveur injoignable / délai dépassé',
    'CORS errors': 'Erreurs CORS',
    'Request aborted by browser': 'Requête interrompue par le navigateur',
    'Network errors are different from HTTP exceptions. The server never responded at all.':
        "Une erreur réseau n'est pas une exception HTTP. Le serveur n'a jamais répondu.",
    'Error Interception': 'Interception des erreurs',
    'Toggle global <code>networkError</code> listener.': "Activez ou désactivez l'écouteur global <code>networkError</code>.",
    'Disable Interception': "Désactiver l'interception",
    'Enable Interception': "Activer l'interception",
    Active: 'Active',
    Inactive: 'Inactive',
    'When active, <plain>event.preventDefault()</plain> stops the default network error behavior.':
        "Quand l'interception est active, <plain>event.preventDefault()</plain> empêche le comportement par défaut des erreurs réseau.",
    '<strong>To test:</strong> Open DevTools → Network → set throttling to "Offline", then try navigating.':
        '<strong>Pour tester :</strong> ouvrez les DevTools → Network → réglez la limitation sur « Offline », puis essayez de naviguer.',
    'Enable interception and simulate an offline state to see events.':
        "Activez l'interception et simulez un état hors ligne pour voir les événements.",
    'API Reference': "Référence de l'API",
    'Per-visit callback:': 'Callback par visite :',
    'Global event:': 'Événement global :',
};

export default fr;
