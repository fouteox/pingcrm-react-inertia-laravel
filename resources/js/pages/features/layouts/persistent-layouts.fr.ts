import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Page 1 State': 'État de la page 1',
    'This state belongs to the page component. It resets every time you navigate.':
        'Cet état appartient au composant de page. Chaque navigation le réinitialise.',
    'Page counter:': 'Compteur de la page :',
    'Decrement page counter': 'Décrémenter le compteur de la page',
    'Increment page counter': 'Incrémenter le compteur de la page',
    'Increment this counter, switch to Page 2, then come back. This resets to 0 because the page component remounts. The stopwatch and counter above persist because they live in the layout.':
        "Incrémentez ce compteur, passez à la page 2, puis revenez. Il retombe à 0 parce que React remonte le composant de page. Le chronomètre et le compteur du dessus persistent parce qu'ils vivent dans le layout.",
    'How It Works': 'Fonctionnement',
    'Pages declare their layouts with the <code>layout</code> property instead of wrapping their content in JSX.':
        "Les pages déclarent leurs layouts avec la propriété <code>layout</code> au lieu d'envelopper leur contenu dans le JSX.",
    'Persistent (this page):': 'Persistant (cette page) :',
    'Wrapper in JSX (non-persistent):': 'Enveloppe dans le JSX (non persistant) :',
    'With persistent layouts, Inertia keeps the layout instance mounted and only swaps the page it renders as <plain>children</plain>. Layout state, intervals, and event listeners all survive navigation.':
        "Avec les layouts persistants, Inertia garde l'instance du layout montée et ne remplace que la page qu'il rend comme <plain>children</plain>. L'état du layout, ses intervalles et ses écouteurs d'événements survivent tous à la navigation.",
};

export default fr;
