import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Error handling patterns. Server-side errors, error bags, and manual error management.':
        "Différentes façons de gérer les erreurs : erreurs côté serveur, sacs d'erreurs et gestion manuelle.",
    'Server-Side Validation': 'Validation côté serveur',
    'Submit an empty form to see server validation errors with custom messages.':
        'Envoyez le formulaire vide pour voir les erreurs de validation du serveur, avec leurs messages personnalisés.',
    Name: 'Nom',
    Email: 'E-mail',
    Age: 'Âge',
    Website: 'Site web',
    'Validating...': 'Validation en cours...',
    Submit: 'Envoyer',
    'Error Bags': "Sacs d'erreurs",
    'When multiple forms share field names, validation errors can bleed between them. The <pill>errorBag</pill> option scopes errors under a unique key (<pill>page.props.errors.secondaryForm</pill>) so each form only displays its own errors. If the backend uses <pill>validateWithBag()</pill>, you must specify a matching <pill>errorBag</pill> on the frontend so Inertia knows where to find the errors.':
        "Quand plusieurs formulaires partagent des noms de champs, les erreurs de validation peuvent déborder de l'un sur l'autre. L'option <pill>errorBag</pill> range les erreurs sous une clé unique (<pill>page.props.errors.secondaryForm</pill>), si bien que chaque formulaire n'affiche que les siennes. Si le backend utilise <pill>validateWithBag()</pill>, vous devez indiquer le même <pill>errorBag</pill> côté frontend pour qu'Inertia sache où trouver les erreurs.",
    Title: 'Titre',
    'Body (min 10 characters)': 'Contenu (10 caractères au minimum)',
    'Submit (Error Bag)': "Envoyer (sac d'erreurs)",
    'Manual Error Management': 'Gestion manuelle des erreurs',
    'Use setError() and clearErrors() to manage errors programmatically.': 'Utilisez setError() et clearErrors() pour gérer les erreurs par le code.',
    'This name is already taken': 'Ce nom est déjà pris',
    'Email is blocked': 'Cette adresse e-mail est bloquée',
    'Domain not allowed': 'Domaine non autorisé',
    'clearErrors() (all)': 'clearErrors() (toutes)',
    'Primary Form State': 'État du formulaire principal',
    'Secondary Form State': 'État du formulaire secondaire',
};

export default fr;
