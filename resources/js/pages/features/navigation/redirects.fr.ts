import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Server-side redirect patterns in Inertia. All redirects from PUT, PATCH, and DELETE are automatically converted to 303 responses.':
        'Les schémas de redirection côté serveur dans Inertia. Toutes les redirections qui suivent une requête PUT, PATCH ou DELETE sont automatiquement converties en réponses 303.',
    'Server Response': 'Réponse du serveur',
    'Timestamp:': 'Horodatage :',
    'Flash:': 'Flash :',
    'The most common pattern. Redirects back to the previous page after processing a form or action.':
        "Le cas le plus courant. Redirige vers la page précédente après le traitement d'un formulaire ou d'une action.",
    "Uses <plain>Inertia::flash('message', ...)-&gt;back()</plain> to redirect back with flash data.":
        "Utilise <plain>Inertia::flash('message', ...)-&gt;back()</plain> pour rediriger vers la page précédente avec des données flash.",
    'Submit and redirect back': 'Envoyer et revenir en arrière',
    'Redirect to a specific named route. Commonly used after creating or updating a resource.':
        "Redirige vers une route nommée précise. Courant après la création ou la mise à jour d'une ressource.",
    "Uses <plain>Inertia::flash(...)</plain> then <plain>to_route('features.navigation.redirects')</plain> to redirect to a named route.":
        "Utilise <plain>Inertia::flash(...)</plain> puis <plain>to_route('features.navigation.redirects')</plain> pour rediriger vers une route nommée.",
    'Submit and redirect to route': 'Envoyer et rediriger vers la route',
    'External redirects that leave the Inertia app. Generates a 409 response with an X-Inertia-Location header.':
        "Redirections externes, qui quittent l'application Inertia. Produit une réponse 409 avec un en-tête X-Inertia-Location.",
    'Triggers a full page visit to an external URL via <plain>window.location</plain>. The browser navigates away from the SPA entirely.':
        'Déclenche une visite de page complète vers une URL externe via <plain>window.location</plain>. Le navigateur quitte entièrement la SPA.',
    'Redirect externally': "Rediriger vers l'extérieur",
    '303 Redirect Behavior': 'Comportement des redirections 303',
    'PUT, PATCH, and DELETE requests are automatically converted to GET redirects via 303 status.':
        'Les requêtes PUT, PATCH et DELETE sont automatiquement converties en redirections GET grâce au statut 303.',
    "This prevents browsers from resubmitting the original request method on redirect. Inertia's server-side adapter handles this automatically.":
        "Le navigateur ne peut ainsi pas rejouer la méthode de la requête d'origine lors de la redirection. L'adaptateur serveur d'Inertia s'en charge automatiquement.",
    'How it works:': 'Déroulement :',
    'Client sends PUT/PATCH/DELETE request': 'Le client envoie une requête PUT, PATCH ou DELETE',
    'Server responds with 303 redirect': 'Le serveur répond par une redirection 303',
    'Browser follows redirect with GET request': 'Le navigateur suit la redirection avec une requête GET',
    'Inertia renders the redirected page': 'Inertia affiche la page de destination',
};

export default fr;
