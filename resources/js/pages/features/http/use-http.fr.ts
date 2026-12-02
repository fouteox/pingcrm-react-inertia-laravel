import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    useHttp: 'useHttp',
    'Non-Inertia HTTP requests with <code>useHttp()</code>. Like <code>useForm()</code> but returns JSON, no page visit.':
        'Requêtes HTTP hors Inertia avec <code>useHttp()</code>. Comme <code>useForm()</code>, mais avec une réponse JSON et sans visite de page.',
    'API Request Demo': 'Démonstration de requête API',
    'Send a POST request to a JSON endpoint. No page navigation occurs.':
        "Envoyez une requête POST à un point d'accès JSON. Aucune navigation de page n'a lieu.",
    'Your Name': 'Votre nom',
    'Enter your name...': 'Saisissez votre nom...',
    'Sending...': 'Envoi...',
    'Send Request': 'Envoyer la requête',
    Cancel: 'Annuler',
    'Request cancelled': 'Requête annulée',
    'Reactive State': 'État réactif',
    'All the state properties from <code>useHttp()</code>.': "Toutes les propriétés d'état de <code>useHttp()</code>.",
    Response: 'Réponse',
    'The JSON response from the API endpoint.': "La réponse JSON du point d'accès de l'API.",
    'Send a request to see the response.': 'Envoyez une requête pour voir la réponse.',
    'useHttp vs useForm': 'useHttp ou useForm',
    'When to use which.': "Quand utiliser l'un ou l'autre.",
    'Triggers Inertia page visits. Server returns Inertia responses. Page component gets swapped.':
        'Déclenche des visites de page Inertia. Le serveur renvoie des réponses Inertia. Le composant de page est remplacé.',
    'Plain HTTP requests. Server returns JSON. No page navigation. Great for API endpoints, toggles, status checks.':
        "De simples requêtes HTTP. Le serveur renvoie du JSON. Aucune navigation de page. Idéal pour les points d'accès d'API, les bascules et les vérifications d'état.",
};

export default fr;
