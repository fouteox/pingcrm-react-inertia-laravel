import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Declarative <Form> component with render props. No useForm hook needed.':
        'Composant <Form> déclaratif, avec render props. Aucun hook useForm nécessaire.',
    'Demo Form': 'Formulaire de démonstration',
    'Uses the <Form> component with native HTML inputs and render props.':
        'Utilise le composant <Form> avec des champs HTML natifs et des render props.',
    Name: 'Nom',
    Email: 'E-mail',
    Bio: 'Biographie',
    'Tell us about yourself...': 'Parlez-nous de vous...',
    Role: 'Rôle',
    Developer: 'Développeur',
    Designer: 'Designer',
    Manager: 'Responsable',
    Other: 'Autre',
    'Subscribe to newsletter': "S'abonner à la lettre d'information",
    'Submitting...': 'Envoi...',
    Submit: 'Envoyer',
    'Unsaved changes': 'Modifications non enregistrées',
    'Saved!': 'Enregistré !',
    'Render Prop Methods': 'Méthodes des render props',
    'Manual error via setError()': 'Erreur manuelle posée par setError()',
    'Render Props (Reactive State)': 'Render props (état réactif)',
    'Live state from the Form component, read via useFormContext().': 'État en direct du composant Form, lu avec useFormContext().',
    'Ref Methods': 'Méthodes de la ref',
    'Control the form from outside using a ref.': "Pilotez le formulaire de l'extérieur à l'aide d'une ref.",
    'These buttons call methods via <pill>formRef.current?.method()</pill> from outside the &lt;Form&gt; render prop scope.':
        'Ces boutons appellent les méthodes par <pill>formRef.current?.method()</pill>, hors de la portée de la render prop de &lt;Form&gt;.',
};

export default fr;
