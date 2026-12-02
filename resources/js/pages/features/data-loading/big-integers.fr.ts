import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'JavaScript rounds integers outside its safe range while parsing JSON. With <code>preserveBigIntegers()</code> they arrive as native <code>BigInt</code> values instead.':
        'En analysant le JSON, JavaScript arrondit les entiers situés hors de sa plage sûre. Avec <code>preserveBigIntegers()</code>, ils arrivent sous forme de valeurs <code>BigInt</code> natives.',
    'Server Setting': 'Réglage côté serveur',
    'Toggle big integer support for this response and watch the order ID change.':
        "Activez ou désactivez la prise en charge des grands entiers pour cette réponse et regardez l'ID de commande changer.",
    Enabled: 'Activé',
    Disabled: 'Désactivé',
    'Controller:': 'Contrôleur :',
    'You may also enable it for every response with the <plain>preserve_big_integers</plain> option in <plain>config/inertia.php</plain>.':
        "Vous pouvez aussi l'activer pour toutes les réponses avec l'option <plain>preserve_big_integers</plain> de <plain>config/inertia.php</plain>.",
    'Received Props': 'Props reçues',
    'What the page component receives from the server.': 'Ce que le composant de page reçoit du serveur.',
    'Order ID': 'ID de commande',
    Exact: 'Exact',
    Rounded: 'Arrondi',
    'typeof: <type>{{type}}</type> · sent as {{expected}}': 'typeof : <type>{{type}}</type> · envoyé sous la forme {{expected}}',
    'Customer ID': 'ID client',
    'typeof: <type>{{type}}</type> · integers within the safe range stay regular numbers':
        'typeof : <type>{{type}}</type> · les entiers de la plage sûre restent des nombres ordinaires',
    'Submitting Big Integers': 'Envoi de grands entiers',
    'A <code>BigInt</code> submitted through the router is sent as its digits, so the controller receives the exact value.':
        'Un <code>BigInt</code> envoyé par le routeur part sous la forme de ses chiffres, si bien que le contrôleur reçoit la valeur exacte.',
    'Submit Order ID': "Envoyer l'ID de commande",
    'Server received <plain>{{id}}</plain>': 'Le serveur a reçu <plain>{{id}}</plain>',
    'Page component:': 'Composant de page :',
};

export default fr;
