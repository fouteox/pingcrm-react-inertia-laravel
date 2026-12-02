import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Control how visits affect the browser history stack.': "Contrôlez l'effet des visites sur la pile d'historique du navigateur.",
    'Current State': 'État actuel',
    'Visit #': 'Visite n°',
    'URL:': 'URL :',
    'Timestamp:': 'Horodatage :',
    'replace: true vs push': 'replace: true face à push',
    'Push adds a new history entry. Replace overwrites the current one. Click each a few times, then use the browser Back button to see the difference.':
        "Push ajoute une entrée à l'historique. Replace écrase l'entrée actuelle. Cliquez plusieurs fois sur chacun, puis utilisez le bouton Retour du navigateur pour voir la différence.",
    'Push (default)': 'Push (par défaut)',
    'Each click adds a history entry. Back returns to the previous visit.':
        "Chaque clic ajoute une entrée à l'historique. Retour ramène à la visite précédente.",
    Replace: 'Replace',
    'Each click overwrites the current entry. Back skips replaced visits entirely.':
        "Chaque clic écrase l'entrée actuelle. Retour saute entièrement les visites remplacées.",
    'preserveUrl: true': 'preserveUrl: true',
    'Makes a server request but keeps the browser URL unchanged. First use the Push button a few times to increase the visit number, then try these.':
        "Envoie une requête au serveur sans changer l'URL du navigateur. Utilisez d'abord le bouton Push plusieurs fois pour augmenter le numéro de visite, puis essayez ces boutons.",
    'The timestamp updates but the URL stays the same.': "L'horodatage change, mais l'URL reste la même.",
    'POST (default)': 'POST (par défaut)',
    'For comparison. The URL may update.': "Pour comparaison. L'URL peut changer.",
};

export default fr;
