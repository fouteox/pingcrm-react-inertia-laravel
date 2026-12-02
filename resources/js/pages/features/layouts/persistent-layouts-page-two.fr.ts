import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Page 2 State': 'État de la page 2',
    'A different page component with its own state. This also resets on navigation.':
        'Un autre composant de page, avec son propre état. La navigation le réinitialise lui aussi.',
    'Type something...': 'Saisissez quelque chose...',
    'Type in these fields, switch to Page 1, then come back. The inputs clear because this page component remounts. The layout state above stays intact.':
        "Saisissez du texte dans ces champs, passez à la page 1, puis revenez. Les champs se vident parce que React remonte ce composant de page. L'état du layout, au-dessus, reste intact.",
    'What Persists': 'Ce qui persiste',
    'Everything in the layout component survives navigation between pages that share it.':
        'Tout ce que contient le composant de layout survit à la navigation entre les pages qui le partagent.',
    '<term>State and refs</term> keep their values (stopwatch, counter).':
        "<term>L'état et les refs</term> gardent leurs valeurs, comme le chronomètre et le compteur.",
    '<term>Intervals and timers</term> continue running without interruption.':
        '<term>Les intervalles et les minuteurs</term> continuent de tourner sans interruption.',
    '<term>Event listeners</term> registered in the layout stay attached.':
        "<term>Les écouteurs d'événements</term> enregistrés dans le layout restent attachés.",
    '<term>Mount effects</term> only run once, not on every navigation.':
        "<term>Les effets de montage</term> ne s'exécutent qu'une fois, et non à chaque navigation.",
    'Click "Leave layout" to navigate away. When you return, the layout remounts and all state resets.':
        'Cliquez sur « Quitter le layout » pour partir. À votre retour, React remonte le layout et tout son état repart de zéro.',
};

export default fr;
