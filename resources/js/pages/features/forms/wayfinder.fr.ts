import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    Submit: 'Envoyer',
    Wayfinder: 'Wayfinder',
    "Wayfinder generates type-safe TypeScript functions from your Laravel routes. Each section compares hardcoded URLs with Wayfinder equivalents across Inertia's APIs.":
        "Wayfinder génère des fonctions TypeScript typées à partir de vos routes Laravel. Chaque section compare les URL écrites en dur à leurs équivalents Wayfinder, pour chacune des API d'Inertia.",
    'Name...': 'Nom...',
    'Saved!': 'Enregistré !',
    'Hardcoded URLs': 'URL en dur',
    'The traditional approach. Works, but fragile when routes change.':
        "L'approche traditionnelle. Elle fonctionne, mais reste fragile quand les routes changent.",
    Contacts: 'Contacts',
    'Controller Actions': 'Actions de contrôleur',
    'Import by controller method. Keeps frontend in sync with your PHP controllers.':
        'Importez par méthode de contrôleur. Le frontend reste synchronisé avec vos contrôleurs PHP.',
    'Pass the action directly to submit(). Method and URL are extracted automatically.':
        "Passez l'action directement à submit(). La méthode et l'URL en sont extraites automatiquement.",
    'The action prop accepts the { url, method } object directly.': "La prop action accepte directement l'objet { url, method }.",
    'router and Link both accept { url, method } objects.': 'router et Link acceptent tous deux les objets { url, method }.',
    'Toggle favorite': 'Basculer le favori',
    'Named Routes': 'Routes nommées',
    'Import by route name. Mirrors your Laravel route names exactly.':
        'Importez par nom de route. Les fonctions reprennent exactement les noms de vos routes Laravel.',
    'Named route actions work exactly the same as controller actions.':
        'Les actions de routes nommées fonctionnent exactement comme les actions de contrôleur.',
    'Pass the named route action directly to action.': "Passez l'action de la route nommée directement à action.",
    'Use named routes for navigation and programmatic visits.': 'Utilisez les routes nommées pour la navigation et les visites programmatiques.',
    'All contacts': 'Tous les contacts',
    'Create contact': 'Créer un contact',
    'Edit {{name}}': 'Modifier {{name}}',
    'Conventional Forms': 'Formulaires classiques',
    'The <code>.form()</code> method returns <code>{ action, method }</code> to spread onto the <code>&lt;Form&gt;</code> component.':
        'La méthode <code>.form()</code> renvoie <code>{ action, method }</code>, à passer par décomposition au composant <code>&lt;Form&gt;</code>.',
    'Spread with .form()': 'Décomposition avec .form()',
    'With route parameters': 'Avec des paramètres de route',
    'Query Parameters': 'Paramètres de requête',
    'Append or merge query params on any Wayfinder route.': "Ajoutez ou fusionnez des paramètres de requête sur n'importe quelle route Wayfinder.",
    'Sets query parameters on the generated URL.': "Définit les paramètres de requête de l'URL générée.",
    'Search "Jane"': 'Rechercher « Jane »',
    'With trashed': 'Avec les éléments supprimés',
    'Merges with current URL params. Pass null to remove a param.':
        "Fusionne avec les paramètres de l'URL courante. Passez null pour retirer un paramètre.",
    'Merge page=2': 'Fusionner page=2',
    'Real-time server-side validation. Pass the Wayfinder URL to <code>useForm</code> or the <code>&lt;Form&gt;</code> component. The route must use the <code>precognitive</code> middleware.':
        "Validation côté serveur en temps réel. Passez l'URL Wayfinder à <code>useForm</code> ou au composant <code>&lt;Form&gt;</code>. La route doit utiliser le middleware <code>precognitive</code>.",
    'Chain <code>.withPrecognition()</code> on <code>useForm</code> and pass a Wayfinder route directly.':
        'Chaînez <code>.withPrecognition()</code> sur <code>useForm</code> et passez-lui directement une route Wayfinder.',
    Username: "Nom d'utilisateur",
    '3-20 chars, letters/numbers/dashes': '3 à 20 caractères, lettres, chiffres ou tirets',
    'Available!': 'Disponible !',
    'Min 8 characters': '8 caractères minimum',
    'Creating...': 'Création...',
    'Validating...': 'Validation en cours...',
    'Create Account': 'Créer un compte',
    'The <code>&lt;Form&gt;</code> component has built-in precognition support. Use <code>.form()</code> or pass the action object, then add <code>validationTimeout</code> to enable it.':
        "Le composant <code>&lt;Form&gt;</code> prend en charge Precognition nativement. Utilisez <code>.form()</code> ou passez l'objet d'action, puis ajoutez <code>validationTimeout</code> pour l'activer.",
};

export default fr;
