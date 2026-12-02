import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Document head management with Inertia.js': 'Gestion du head du document avec Inertia.js',
    'Document <code>&lt;head&gt;</code> management with <code>&lt;Head&gt;</code> for titles, meta tags, and more.':
        'Gestion du <code>&lt;head&gt;</code> du document avec <code>&lt;Head&gt;</code>, pour les titres, les balises meta et le reste.',
    'Dynamic Title': 'Titre dynamique',
    'Change the page title and watch the browser tab update in real time.':
        "Modifiez le titre de la page et regardez l'onglet du navigateur se mettre à jour en temps réel.",
    'Page Title': 'Titre de la page',
    'Enter a title...': 'Saisissez un titre...',
    'Current:': 'Actuel :',
    'Check the browser tab. The title updates reactively.': "Regardez l'onglet du navigateur. Le titre suit chaque modification.",
    'Meta Tags': 'Balises meta',
    'Manage meta description, OG tags, and more.': 'Gérez la meta description, les balises OG et le reste.',
    'Meta Description': 'Meta description',
    'Enter a description...': 'Saisissez une description...',
    'Current meta tags:': 'Balises meta actuelles :',
    'Title Template': 'Gabarit de titre',
    'Global title formatting via <code>createInertiaApp</code>.': 'Mise en forme globale du titre avec <code>createInertiaApp</code>.',
    'This app uses the template above. So <plain>&lt;Head title="Home" /&gt;</plain> becomes <plain>"Home - {{appName}}"</plain> in the browser tab.':
        'Cette application utilise le gabarit ci-dessus. <plain>&lt;Head title="Home" /&gt;</plain> devient donc <plain>"Home - {{appName}}"</plain> dans l\'onglet du navigateur.',
    'Tag Deduplication': 'Dédoublonnage des balises',
    'Use <code>head-key</code> to prevent duplicate tags.': 'Utilisez <code>head-key</code> pour éviter les balises en double.',
    'Layout sets defaults:': 'Le layout pose les valeurs par défaut :',
    'Page overrides:': 'La page les remplace :',
    'Only one tag with the same <plain>head-key</plain> renders. The page-level tag wins.':
        "Inertia ne rend qu'une balise par <plain>head-key</plain>. Celle de la page l'emporte.",
    'API Reference': "Référence de l'API",
    'Title shorthand': 'Raccourci pour le titre',
    'Full control': 'Contrôle complet',
    'Reset on unmount': 'Réinitialisation au démontage',
    'When a page unmounts,\nits Head tags are removed\nautomatically.':
        'Quand une page est démontée,\nInertia retire ses balises Head\nautomatiquement.',
};

export default fr;
