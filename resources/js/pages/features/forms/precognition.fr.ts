import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    Precognition: 'Precognition',
    'Real-time server-side validation on field change. No page submission needed.':
        "Validation côté serveur en temps réel, dès qu'un champ change. Aucun envoi du formulaire n'est nécessaire.",
    'useForm + Precognition': 'useForm + Precognition',
    'Form Component + Precognition': 'Composant Form + Precognition',
    'Create Account (useForm)': 'Créer un compte (useForm)',
    'Type in each field and tab away. Validation runs against the server in real time via precognition.':
        'Remplissez chaque champ, puis quittez-le avec la touche Tab. La validation interroge le serveur en temps réel grâce à Precognition.',
    Username: "Nom d'utilisateur",
    'Username available!': "Nom d'utilisateur disponible !",
    '3-20 characters, letters, numbers, dashes only.': '3 à 20 caractères : lettres, chiffres et tirets uniquement.',
    Email: 'E-mail',
    Password: 'Mot de passe',
    'Minimum 8 characters.': '8 caractères au minimum.',
    'Confirm Password': 'Confirmer le mot de passe',
    'Creating...': 'Création...',
    'Validating...': 'Validation en cours...',
    'Create Account': 'Créer un compte',
    'Precognition State': 'État de Precognition',
    'Real-time state from the precognition validation system.': 'État en temps réel du système de validation Precognition.',
    'Field Status': 'État des champs',
    'Per-field touched, valid, and invalid state.': 'État touched, valid et invalid de chaque champ.',
    Actions: 'Actions',
    "validate() only triggers a precognitive request when the field's value differs from its default. Unchanged fields are skipped.":
        'validate() ne déclenche une requête Precognition que si la valeur du champ diffère de sa valeur par défaut. Les champs inchangés sont ignorés.',
    'Create Account (Form Component)': 'Créer un compte (composant Form)',
    'The <code>&lt;Form&gt;</code> component has built-in precognition support via <code>validationTimeout</code> and render props like <code>validate</code>, <code>valid</code>, <code>invalid</code>.':
        'Le composant <code>&lt;Form&gt;</code> intègre Precognition, avec <code>validationTimeout</code> et des render props comme <code>validate</code>, <code>valid</code> et <code>invalid</code>.',
    'Form Component vs useForm': 'Composant Form face à useForm',
    useForm: 'useForm',
    'Both approaches provide the same precognition features. The <pill>&lt;Form&gt;</pill> component uses native HTML inputs and exposes validation via render props, while <pill>useForm</pill> uses controlled inputs bound with <pill>setData</pill>.':
        'Les deux approches offrent les mêmes fonctionnalités Precognition. Le composant <pill>&lt;Form&gt;</pill> utilise des champs HTML natifs et expose la validation par des render props, tandis que <pill>useForm</pill> utilise des champs contrôlés, liés avec <pill>setData</pill>.',
};

export default fr;
