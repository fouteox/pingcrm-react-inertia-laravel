import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Multi-level layout nesting using <code>Page.layout = [Outer, Inner]</code>.':
        'Imbrication de layouts sur plusieurs niveaux avec <code>Page.layout = [Outer, Inner]</code>.',
    'How Nesting Works': "Fonctionnement de l'imbrication",
    'Pass an array of layouts to nest them from outermost to innermost.':
        'Passez un tableau de layouts pour les imbriquer, du plus externe au plus interne.',
    'This renders as: <plain>AppLayout &gt; SectionLayout &gt; Page Content</plain>. Each layout renders its <plain>children</plain> prop for its child content.':
        'Le rendu obtenu est <plain>AppLayout &gt; SectionLayout &gt; contenu de la page</plain>. Chaque layout rend sa prop <plain>children</plain> pour afficher son contenu enfant.',
    'Nesting Visualization': "Visualisation de l'imbrication",
    'How nested layouts wrap around page content.': 'Comment les layouts imbriqués enveloppent le contenu de la page.',
    'App Layout (outermost)': "Layout de l'application (le plus externe)",
    'Section Layout (middle)': 'Layout de section (intermédiaire)',
    'Page Content (innermost)': 'Contenu de la page (le plus interne)',
    'This is where your page component renders.': "C'est ici que s'affiche votre composant de page.",
    "This App's Layout Structure": 'Structure des layouts de cette application',
    'How this demo app uses layouts.': 'Comment cette application de démonstration utilise les layouts.',
    'Standard pages:': 'Pages standard :',
    'A single default layout, set once in <plain>createInertiaApp</plain>. The page only declares the props it passes to that layout.':
        "Un seul layout par défaut, défini une fois dans <plain>createInertiaApp</plain>. La page ne déclare que les props qu'elle passe à ce layout.",
    'Persistent nested:': 'Imbrication persistante :',
    'The JSX has no layout wrapper. Inertia manages both layouts externally.':
        "Le JSX n'a aucune enveloppe de layout. Inertia gère les deux layouts de l'extérieur.",
};

export default fr;
