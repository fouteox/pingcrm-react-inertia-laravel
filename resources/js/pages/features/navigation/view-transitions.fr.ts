import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    "Use the browser's native View Transitions API for smooth page navigation animations. Falls back to standard transitions in unsupported browsers.":
        "Utilisez l'API View Transitions native du navigateur pour animer en douceur la navigation entre les pages. Les navigateurs qui ne la prennent pas en charge retombent sur les transitions standard.",
    'With View Transitions': 'Avec les transitions de vue',
    'These links use <code>viewTransition</code> for a smooth cross-fade animation.':
        'Ces liens utilisent <code>viewTransition</code> pour une animation fluide en fondu enchaîné.',
    'Without View Transitions': 'Sans les transitions de vue',
    'Standard navigation. No cross-fade animation.': 'Navigation standard. Aucune animation en fondu enchaîné.',
    'Programmatic Visits': 'Visites programmatiques',
    'Use <code>router.visit(url, { viewTransition: true })</code> for programmatic navigation with transitions.':
        'Utilisez <code>router.visit(url, { viewTransition: true })</code> pour une navigation programmatique avec transitions.',
    Contacts: 'Contacts',
    Organizations: 'Organisations',
    'This Page': 'Cette page',
};

export default fr;
