import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Hash fragment support in redirects. Server-directed fragments and client-side fragment preservation.':
        "Prise en charge des fragments d'URL dans les redirections. Fragments imposés par le serveur et conservation des fragments côté client.",
    'Current URL': 'URL actuelle',
    'The current page URL including any hash fragment.': "L'URL de la page actuelle, avec son fragment éventuel.",
    'Redirected via {{redirectedFrom}}': 'Redirigé via {{redirectedFrom}}',
    'Timestamp:': 'Horodatage :',
    'Hash Fragment Redirect': 'Redirection avec fragment',
    'Server redirects to a URL with a hash fragment. The middleware detects the fragment and ensures Inertia navigates to the correct URL including the hash.':
        "Le serveur redirige vers une URL qui porte un fragment. Le middleware détecte ce fragment et veille à ce qu'Inertia navigue vers la bonne URL, fragment compris.",
    'GET Redirect with #hash': 'Redirection GET avec #hash',
    'POST Redirect with #hash': 'Redirection POST avec #hash',
    'The server redirects to <mono>/url-fragments#server-section</mono>. Check the URL bar after clicking.':
        "Le serveur redirige vers <mono>/url-fragments#server-section</mono>. Regardez la barre d'adresse après avoir cliqué.",
    Server: 'Serveur',
    'Preserve Fragment': 'Conserver le fragment',
    'Navigate with a hash fragment through a server redirect. <code>preserveFragment()</code> keeps the client-side fragment intact on the final URL.':
        "Naviguez avec un fragment à travers une redirection du serveur. <code>preserveFragment()</code> conserve intact, sur l'URL finale, le fragment fourni par le client.",
    'Visit with #my-fragment': 'Visite avec #my-fragment',
    'Link with #link-fragment': 'Lien avec #link-fragment',
    'The server redirects to a different URL, but the original hash fragment survives.':
        "Le serveur redirige vers une autre URL, mais le fragment d'origine est conservé.",
    'Server Section': 'Section serveur',
    'This card has <code>id="server-section"</code>. The hash redirect scrolls here.':
        'Cette carte porte <code>id="server-section"</code>. La redirection avec fragment fait défiler la page jusqu\'ici.',
    'If you arrived via the hash redirect buttons above, the URL should contain <mono>#server-section</mono> and the browser scrolled to this card.':
        "Si vous êtes arrivé ici par les boutons de redirection avec fragment ci-dessus, l'URL doit contenir <mono>#server-section</mono> et le navigateur a défilé jusqu'à cette carte.",
    'Key Differences': 'Principales différences',
    'The <em>server</em> decides the hash fragment. Redirect response includes <plain>#section</plain> in the URL. Middleware converts to SPA visit.':
        "C'est le <em>serveur</em> qui choisit le fragment. La réponse de redirection contient <plain>#section</plain> dans l'URL. Le middleware la convertit en visite SPA.",
    'The <em>client</em> supplies the hash fragment. The server calls <plain>-&gt;preserveFragment()</plain> on the redirect to keep the original fragment on the final URL.':
        "C'est le <em>client</em> qui fournit le fragment. Le serveur appelle <plain>-&gt;preserveFragment()</plain> sur la redirection pour garder le fragment d'origine sur l'URL finale.",
    'API Reference': "Référence de l'API",
    'Hash Redirect (server)': 'Redirection avec fragment (serveur)',
    'preserveFragment (server)': 'preserveFragment (serveur)',
    'Client usage': 'Utilisation côté client',
};

export default fr;
