import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Loading from server...': 'Chargement depuis le serveur...',
    'Fetching...': 'Récupération...',
    'Navigating from source (was: "{{message}}")': 'Navigation depuis la source (auparavant : « {{message}} »)',
    'Waiting for server...': 'En attente du serveur...',
    'Navigate to a component instantly before the server responds using <code>component</code> and <code>pageProps</code> options.':
        'Affichez un composant instantanément, avant la réponse du serveur, grâce aux options <code>component</code> et <code>pageProps</code>.',
    'Current Page State': 'État actuel de la page',
    'Props on this page (used by the callback demo).': 'Props de cette page (utilisées par la démonstration du callback).',
    'How It Works': 'Fonctionnement',
    '1. Instant swap': '1. Remplacement instantané',
    'The target component renders immediately with placeholder or shared props.':
        "Le composant cible s'affiche immédiatement, avec des props provisoires ou partagées.",
    '2. Server request': '2. Requête au serveur',
    'The actual HTTP request fires in the background.': 'La véritable requête HTTP part en arrière-plan.',
    '3. Props update': '3. Mise à jour des props',
    'When the server responds, real props silently replace the placeholders. Redirects also work correctly.':
        'Quand le serveur répond, les vraies props remplacent discrètement les valeurs provisoires. Les redirections fonctionnent elles aussi correctement.',
    'Basic Instant Visit': 'Visite instantanée simple',
    'Provide a <code>component</code> name. The page swaps immediately with shared props. The target component should handle missing page-specific props gracefully (e.g. optional chaining). Server response replaces props when ready.':
        "Indiquez un nom de composant dans <code>component</code>. La page est remplacée immédiatement, avec les props partagées. Le composant cible doit supporter sans erreur l'absence de ses props propres, par exemple grâce au chaînage optionnel. La réponse du serveur remplace les props dès qu'elle arrive.",
    'Visit Target (2s delay)': 'Visiter la cible (délai de 2 s)',
    'With Placeholder Props': 'Avec des props provisoires',
    'Use <code>pageProps</code> callback to provide placeholder props. When <code>pageProps</code> is provided, shared props are not automatically carried over, so spread them yourself.':
        'Utilisez le callback <code>pageProps</code> pour fournir des props provisoires. Quand <code>pageProps</code> est fourni, les props partagées ne sont pas reprises automatiquement : recopiez-les vous-même par décomposition.',
    'Visit with Placeholders': 'Visiter avec des props provisoires',
    'Callback Props': 'Props par callback',
    'Pass <code>pageProps</code> as a function. Receives current page props and shared props as arguments.':
        'Passez <code>pageProps</code> sous forme de fonction. Elle reçoit en arguments les props de la page actuelle et les props partagées.',
    'Visit with Callback': 'Visiter avec un callback',
    'Link Component': 'Composant Link',
    'Use the <code>component</code> prop on <code>&lt;Link&gt;</code> for declarative instant visits.':
        'Utilisez la prop <code>component</code> de <code>&lt;Link&gt;</code> pour des visites instantanées déclaratives.',
    'Link with component': 'Lien avec component',
    'API Reference': "Référence de l'API",
    'pageProps callback': 'Callback pageProps',
};

export default fr;
