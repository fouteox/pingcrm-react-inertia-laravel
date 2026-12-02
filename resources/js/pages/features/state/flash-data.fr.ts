import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'One-time messages with <code>Inertia::flash()</code> (server) and <code>router.flash()</code> (client).':
        'Messages à usage unique avec <code>Inertia::flash()</code> (serveur) et <code>router.flash()</code> (client).',
    'Flash received: "{{message}}" (type: {{type}})': 'Flash reçu : « {{message}} » (type : {{type}})',
    "[router.on('flash')] keys: {{keys}}": "[router.on('flash')] clés : {{keys}}",
    'Flash event listener registered': "Écouteur d'événement flash enregistré",
    'Flash event listener removed': "Écouteur d'événement flash retiré",
    'Server-Side Flash': 'Flash côté serveur',
    "<code>Inertia::flash('key', 'value')-&gt;back()</code>. Sends flash with a server request.":
        "<code>Inertia::flash('key', 'value')-&gt;back()</code>. Envoie le flash avec une requête au serveur.",
    'Success Flash': 'Flash de succès',
    'Error Flash': "Flash d'erreur",
    'Warning Flash': "Flash d'avertissement",
    'Each button sends a POST, the server responds with <plain>Inertia::flash()</plain> and a redirect back.':
        "Chaque bouton envoie un POST, et le serveur répond avec <plain>Inertia::flash()</plain> et une redirection vers la page d'origine.",
    'Client-Side Flash': 'Flash côté client',
    "<code>router.flash('key', 'value')</code>. Sets flash without a server request.":
        "<code>router.flash('key', 'value')</code>. Définit le flash sans requête au serveur.",
    'Client-side flash!': 'Flash côté client !',
    'Client Flash (object)': 'Flash client (objet)',
    'Hello from the client!': 'Bonjour depuis le client !',
    'Client Flash (key/value)': 'Flash client (clé/valeur)',
    'No server request. Flash data is set directly on the client and available via <plain>usePage().flash</plain>.':
        'Aucune requête au serveur. Les données flash sont définies directement sur le client et disponibles via <plain>usePage().flash</plain>.',
    'Callback Flash': 'Flash par callback',
    '<code>router.flash((current) =&gt; ({ ...current, key: value }))</code>. Merge with existing flash.':
        '<code>router.flash((current) =&gt; ({ ...current, key: value }))</code>. Fusionne avec le flash existant.',
    'Increment Counter': 'Incrémenter le compteur',
    'Merged!': 'Fusionné !',
    'Merge Message': 'Fusionner un message',
    'The callback receives current flash data and returns the new flash state, enabling incremental updates.':
        'Le callback reçoit les données flash actuelles et renvoie le nouvel état du flash, ce qui permet des mises à jour incrémentales.',
    'Flash Event Listener': "Écouteur d'événement flash",
    "<code>router.on('flash', callback)</code>. Fires whenever flash data is received.":
        "<code>router.on('flash', callback)</code>. Se déclenche à chaque réception de données flash.",
    Active: 'Actif',
    Inactive: 'Inactif',
    Remove: 'Retirer',
    Register: 'Enregistrer',
    "Register the listener, then trigger any flash. The event log will show entries from both the <chip>useEffect</chip> and the <chip>router.on('flash')</chip> listener.":
        "Enregistrez l'écouteur, puis déclenchez n'importe quel flash. Le journal des événements affichera des entrées venant à la fois du <chip>useEffect</chip> et de l'écouteur <chip>router.on('flash')</chip>.",
    'Current Flash State': 'État actuel du flash',
    '<code>usePage().flash</code>. Reactive access to current flash data.':
        '<code>usePage().flash</code>. Accès réactif aux données flash actuelles.',
    'Flash data is one-time. It clears after being sent to the client and is not persisted in browser history state.':
        "Les données flash sont à usage unique. Elles s'effacent après leur envoi au client et ne sont pas conservées dans l'état de l'historique du navigateur.",
    'Event Log': 'Journal des événements',
    Clear: 'Effacer',
    'Trigger a flash to see events.': 'Déclenchez un flash pour voir les événements.',
};

export default fr;
