import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Intercepted HTTP {{status}}. Default error modal suppressed.': "HTTP {{status}} intercepté. Fenêtre modale d'erreur par défaut bloquée.",
    'Global httpException listener removed': 'Écouteur global httpException retiré',
    'Global httpException listener registered': 'Écouteur global httpException enregistré',
    'onHttpException callback fired: HTTP {{status}}': 'Callback onHttpException déclenché : HTTP {{status}}',
    'Errors handled by the <code>$exceptions-&gt;respond()</code> callback of <code>bootstrap/app.php</code> render as full Inertia pages. Unhandled errors can be intercepted client-side with <code>onHttpException</code>.':
        "Les erreurs gérées par le callback <code>$exceptions-&gt;respond()</code> de <code>bootstrap/app.php</code> s'affichent comme des pages Inertia à part entière. Vous pouvez intercepter les autres côté client avec <code>onHttpException</code>.",
    'Server-Handled Errors': 'Erreurs gérées par le serveur',
    "These status codes are handled by the <code>respond()</code> callback and render the <code>error</code> page component. Use your browser's back button to return. In the local and testing environments the callback skips them, so Laravel returns its own error page and Inertia shows it in a modal.":
        "Le callback <code>respond()</code> gère ces codes d'état et rend le composant de page <code>error</code>. Utilisez le bouton Retour de votre navigateur pour revenir. Dans les environnements local et testing, le callback les ignore. Laravel renvoie alors sa propre page d'erreur et Inertia l'affiche dans une fenêtre modale.",
    'Client-Side Interception': 'Interception côté client',
    'Errors NOT handled server-side trigger the httpException event. Enable interception to suppress the default error modal and stay on this page.':
        "Les erreurs que le serveur ne gère PAS déclenchent l'événement httpException. Activez l'interception pour bloquer la fenêtre modale d'erreur par défaut et rester sur cette page.",
    'Disable Interception': "Désactiver l'interception",
    'Enable Interception': "Activer l'interception",
    Active: 'Active',
    Inactive: 'Inactive',
    'Without interception, this shows the default error modal. With interception enabled, <plain>event.preventDefault()</plain> suppresses it.':
        "Sans interception, ce bouton ouvre la fenêtre modale d'erreur par défaut. Une fois l'interception activée, <plain>event.preventDefault()</plain> la bloque.",
    'Enable interception and trigger an error to see events.': "Activez l'interception et déclenchez une erreur pour voir les événements.",
    'API Reference': "Référence de l'API",
    'Server-side (handled):': 'Côté serveur (géré) :',
    'Client-side (intercepted):': 'Côté client (intercepté) :',
};

export default fr;
