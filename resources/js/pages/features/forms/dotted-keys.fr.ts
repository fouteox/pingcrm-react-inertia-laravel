import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    Submit: 'Envoyer',
    'Nested objects, arrays, and escaped dots in form field names.':
        'Objets imbriqués, tableaux et points échappés dans les noms des champs de formulaire.',
    'Nested Form Fields': 'Champs de formulaire imbriqués',
    'Dotted notation creates nested objects: <code>user.name</code> becomes <code>{ user: { name: ... } }</code>.':
        'La notation pointée crée des objets imbriqués : <code>user.name</code> devient <code>{ user: { name: ... } }</code>.',
    'User (<code>user.*</code>)': 'Utilisateur (<code>user.*</code>)',
    'Address (<code>address.*</code>)': 'Adresse (<code>address.*</code>)',
    'Tags (<code>tags[]</code>)': 'Tags (<code>tags[]</code>)',
    Street: 'Rue',
    'Tag {{number}}': 'Tag {{number}}',
    'Remove tag {{number}}': 'Supprimer le tag {{number}}',
    'Add Tag': 'Ajouter un tag',
    'Submitting...': 'Envoi...',
    'Unsaved changes': 'Modifications non enregistrées',
    'Saved!': 'Enregistré !',
    'Parsed Request Data': 'Données de requête analysées',
    'The server echoes back the parsed data structure via flash.': "Le serveur renvoie par flash la structure de données qu'il a analysée.",
    'Submit the form to see the parsed data structure.': 'Envoyez le formulaire pour voir la structure de données analysée.',
    'How It Works': 'Fonctionnement',
    'Nested Objects': 'Objets imbriqués',
    'Array Fields': 'Champs tableau',
    'Escaped Dots': 'Points échappés',
};

export default fr;
