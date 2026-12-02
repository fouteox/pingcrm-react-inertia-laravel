import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Instant UI feedback with automatic rollback on error. Toggle a favorite and notice how the heart fills immediately while the request is still in flight.':
        "Retour visuel instantané, avec annulation automatique en cas d'erreur. Cliquez sur un cœur et voyez-le se remplir aussitôt, alors que la requête est encore en cours.",
    Contacts: 'Contacts',
    '<code>router.optimistic()</code>. Declarative prop updates with automatic rollback.':
        '<code>router.optimistic()</code>. Mise à jour déclarative des props, avec annulation automatique.',
    '<code>useForm().optimistic()</code>. Chained on the form helper.': '<code>useForm().optimistic()</code>. Chaîné sur le helper de formulaire.',
    '<code>&lt;Form optimistic&gt;</code>. Optimistic updates on the Form component.':
        '<code>&lt;Form optimistic&gt;</code>. Mises à jour optimistes sur le composant Form.',
    'Simulate error (to see rollback)': "Simuler une erreur pour voir l'annulation",
    'Remove from favorites': 'Retirer des favoris',
    'Add to favorites': 'Ajouter aux favoris',
    'No contacts found. Seed the database first.': "Aucun contact trouvé. Peuplez d'abord la base de données.",
    'Approach Comparison': 'Comparaison des approches',
    'Event Log': 'Journal des événements',
    Clear: 'Effacer',
    'Toggle a favorite to see events here.': 'Ajoutez ou retirez un favori pour voir les événements ici.',
    'Toggling {{name}}...': 'Bascule du favori pour {{name}}...',
    'Server confirmed': 'Confirmé par le serveur',
    'Error! Auto-rolled back': 'Erreur ! Annulation automatique',
};

export default fr;
