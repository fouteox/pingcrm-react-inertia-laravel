import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'State persistence across browser history navigation with <code>useRemember()</code>.':
        "Persistance de l'état pendant la navigation dans l'historique du navigateur, avec <code>useRemember()</code>.",
    'Remembered Form State': 'État de formulaire mémorisé',
    'Fill in fields, navigate away, then press the browser back button. The form state is restored.':
        "Remplissez les champs, quittez la page, puis utilisez le bouton Retour du navigateur. L'état du formulaire est restauré.",
    Name: 'Nom',
    Email: 'E-mail',
    Notes: 'Notes',
    'Some notes...': 'Quelques notes...',
    'Navigate Away': 'Quitter la page',
    'Clear Fields': 'Vider les champs',
    'Fill fields, click "Navigate Away", then press browser Back. Fields will be restored.':
        'Remplissez les champs, cliquez sur « Quitter la page », puis utilisez le bouton Retour du navigateur. Les champs seront restaurés.',
    'Remembered Counter': 'Compteur mémorisé',
    'A separate <code>useRemember()</code> instance with its own key.': 'Une autre instance de <code>useRemember()</code>, avec sa propre clé.',
    'Increment the counter, click "Navigate Away", then press browser Back. The counter value is restored.':
        'Incrémentez le compteur, cliquez sur « Quitter la page », puis utilisez le bouton Retour du navigateur. La valeur du compteur est restaurée.',
    '<strong>Manual API:</strong>': '<strong>API manuelle :</strong>',
    "<plain>router.remember(data, 'key')</plain>. Save state": "<plain>router.remember(data, 'key')</plain>. Enregistre l'état",
    "<plain>router.restore('key')</plain>. Restore state": "<plain>router.restore('key')</plain>. Restaure l'état",
};

export default fr;
