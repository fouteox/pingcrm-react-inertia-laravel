import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Compare navigation with and without preserveState to see how local component state behaves.':
        "Comparez la navigation avec et sans preserveState pour voir comment se comporte l'état local du composant.",
    'Local Component State': 'État local du composant',
    'These values live in the React component. They reset on full re-render.':
        "Ces valeurs vivent dans le composant React. Elles sont réinitialisées lors d'un nouveau rendu complet.",
    'Counter:': 'Compteur :',
    'Text input:': 'Champ de texte :',
    'Type something here...': 'Saisissez quelque chose ici...',
    'Server Props': 'Props du serveur',
    'These come from the server and always update.': 'Elles viennent du serveur et sont toujours mises à jour.',
    'Try It': 'Essayez',
    'Increment the counter and type some text, then click each button below. Notice how <code>preserveState</code> keeps local state while still updating server props.':
        "Incrémentez le compteur et saisissez du texte, puis cliquez sur chacun des boutons ci-dessous. Remarquez que <code>preserveState</code> conserve l'état local tout en mettant à jour les props du serveur.",
    'Without preserveState': 'Sans preserveState',
    'Counter & input reset to defaults.': 'Le compteur et le champ reviennent à leurs valeurs par défaut.',
    'With preserveState: true': 'Avec preserveState: true',
    'Counter & input are preserved.': 'Le compteur et le champ sont conservés.',
    'Reload preserves state by default.': "Le rechargement conserve l'état par défaut.",
    '<Link> (no preserveState)': '<Link> (sans preserveState)',
    'State resets.': "L'état est réinitialisé.",
    'State preserved.': "L'état est conservé.",
};

export default fr;
