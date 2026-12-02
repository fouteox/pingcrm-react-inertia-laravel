import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    "The HTTP <code>QUERY</code> method is safe and repeatable like <code>GET</code>, but sends its data in the request body. A good fit for searches and filters that don't fit in a query string. Laravel supports <code>QUERY</code> routes as of version 13.35.":
        'La méthode HTTP <code>QUERY</code> est sûre et répétable comme <code>GET</code>, mais envoie ses données dans le corps de la requête. Elle convient bien aux recherches et aux filtres trop volumineux pour une chaîne de requête. Laravel prend en charge les routes <code>QUERY</code> depuis la version 13.35.',
    Filters: 'Filtres',
    'Submitted with <code>form.query()</code>. The URL stays the same and no history entry is added.':
        "Envoyés avec <code>form.query()</code>. L'URL reste la même et aucune entrée n'est ajoutée à l'historique.",
    'Saved search': 'Recherche enregistrée',
    'Favorite contacts': 'Contacts favoris',
    'A <plain>&lt;Link method="query"&gt;</plain> sends its <plain>data</plain> as the request body too.':
        'Un <plain>&lt;Link method="query"&gt;</plain> envoie lui aussi ses <plain>data</plain> dans le corps de la requête.',
    'Name or email': 'Nom ou e-mail',
    Organizations: 'Organisations',
    'Favorites only': 'Favoris uniquement',
    Clear: 'Effacer',
    'Last Request': 'Dernière requête',
    'What the server received for the latest request.': 'Ce que le serveur a reçu lors de la dernière requête.',
    'Request body:': 'Corps de la requête :',
    'No request body. Submit the filters to make a QUERY visit.': 'Aucun corps de requête. Envoyez les filtres pour effectuer une visite QUERY.',
    Results: 'Résultats',
    'Reload Results': 'Recharger les résultats',
    'A page rendered by a QUERY visit remembers its body. Reloading the results and loading the deferred match count send the same filters again.':
        'Une page rendue par une visite QUERY garde en mémoire le corps de sa requête. Le rechargement des résultats et le chargement différé du nombre de correspondances renvoient les mêmes filtres.',
    'Matches:': 'Correspondances :',
    'Counting...': 'Décompte...',
    'No organization': 'Aucune organisation',
    'No contacts match these filters.': 'Aucun contact ne correspond à ces filtres.',
};

export default fr;
