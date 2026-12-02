import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    Submit: 'Envoyer',
    useFormContext: 'useFormContext',
    'Access parent <code>&lt;Form&gt;</code> state from deeply nested child components. No prop drilling needed.':
        "Accédez à l'état du <code>&lt;Form&gt;</code> parent depuis des composants enfants profondément imbriqués. Plus besoin de faire descendre les props de composant en composant.",
    'Parent Form': 'Formulaire parent',
    'The <code>&lt;Form&gt;</code> wraps child <code>FormContextField</code> components that use <code>useFormContext()</code> to access form state.':
        "Le <code>&lt;Form&gt;</code> englobe des composants enfants <code>FormContextField</code>, qui lisent l'état du formulaire avec <code>useFormContext()</code>.",
    'Enter your name...': 'Saisissez votre nom...',
    Bio: 'Biographie',
    'Tell us about yourself...': 'Parlez-nous de vous...',
    'Submitting...': 'Envoi...',
    'Unsaved changes': 'Modifications non enregistrées',
    'Saved!': 'Enregistré !',
    'Parent Render Props': 'Render props du parent',
    'How It Works': 'Fonctionnement',
    '<strong>1.</strong> The parent renders a <code>&lt;Form&gt;</code> component.':
        '<strong>1.</strong> Le parent rend un composant <code>&lt;Form&gt;</code>.',
    '<strong>2.</strong> Child components call <code>useFormContext()</code> to access the same form state.':
        '<strong>2.</strong> Les composants enfants appellent <code>useFormContext()</code> pour accéder au même état de formulaire.',
    '<strong>3.</strong> No props need to be passed. Context is provided automatically via React context.':
        "<strong>3.</strong> Aucune prop à transmettre. Le contexte React fournit l'état automatiquement.",
    '<strong>4.</strong> Children can read <code>errors</code>, <code>processing</code>, <code>isDirty</code>, and call <code>validate()</code> / <code>touch()</code>.':
        '<strong>4.</strong> Les enfants peuvent lire <code>errors</code>, <code>processing</code> et <code>isDirty</code>, et appeler <code>validate()</code> / <code>touch()</code>.',
    'API Reference': "Référence de l'API",
    'Child Component': 'Composant enfant',
    'Returns undefined outside Form': "Renvoie undefined hors d'un Form",
};

export default fr;
