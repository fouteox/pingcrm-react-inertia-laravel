import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Inertia resets scroll position to the top on every page visit and restores it during back/forward navigation.':
        "Inertia ramène le défilement en haut de la page à chaque visite et restaure sa position lors d'une navigation avec les boutons précédent et suivant.",
    'Scroll Behavior': 'Comportement du défilement',
    'By default, scroll resets to the top on navigation. Use preserveScroll to keep the current position.':
        'Par défaut, le défilement revient en haut à chaque navigation. Utilisez preserveScroll pour conserver la position actuelle.',
    'Default (resets scroll)': 'Par défaut (réinitialise le défilement)',
    'Dynamically decide based on the response.': 'Décidez à la volée, en fonction de la réponse.',
    'Scroll Regions': 'Zones de défilement',
    'Track scroll position for elements with overflow, not just the document.':
        'Suit la position de défilement des éléments à débordement, et pas seulement celle du document.',
    'Add the <plain>scroll-region</plain> attribute to any scrollable container. Inertia will track and restore its scroll position during back/forward navigation.':
        "Ajoutez l'attribut <plain>scroll-region</plain> à n'importe quel conteneur défilant. Inertia suivra sa position de défilement et la restaurera lors d'une navigation avec les boutons précédent et suivant.",
    'Scroll down in the list above, navigate away, then use the browser back button. The scroll position will be restored.':
        'Faites défiler la liste ci-dessus, quittez la page, puis utilisez le bouton précédent du navigateur. La position de défilement sera restaurée.',
};

export default fr;
