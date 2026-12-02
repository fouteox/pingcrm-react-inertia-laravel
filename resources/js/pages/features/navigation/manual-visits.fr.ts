import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Client-side navigation using router.push() and router.replace(). Update the URL and props without a server request.':
        "Navigation côté client avec router.push() et router.replace(). Mettez à jour l'URL et les props sans requête au serveur.",
    'Current State': 'État actuel',
    'URL:': 'URL :',
    'Timestamp:': 'Horodatage :',
    'Counter:': 'Compteur :',
    'URL Replacement': "Remplacement de l'URL",
    'Change the browser URL without making a server request.': "Changez l'URL du navigateur sans envoyer de requête au serveur.",
    'Push new URL': 'Ajouter une nouvelle URL',
    'Adds a new history entry. Press Back to return to the previous URL.':
        "Ajoute une entrée à l'historique. Appuyez sur Retour pour revenir à l'URL précédente.",
    'Replace current URL': "Remplacer l'URL actuelle",
    'Overwrites the current history entry. Back skips this URL.': "Écrase l'entrée actuelle de l'historique. Retour saute cette URL.",
    'Prop Replacement': 'Remplacement des props',
    'Update page props client-side. Use the callback form to spread existing props and override specific ones.':
        'Mettez à jour les props de la page côté client. Utilisez la forme callback pour étaler les props existantes et en remplacer certaines.',
    'Increment a single prop': 'Incrémenter une seule prop',
    'Increment counter': 'Incrémenter le compteur',
    'Spreads current props and overrides counter. Other props stay unchanged.':
        'Étale les props actuelles et remplace counter. Les autres props restent inchangées.',
    'Props callback': 'Callback de props',
    'Transform props + URL': "Transformer les props et l'URL",
    'Receives current props as an argument. Multiplies the counter by 10 and overrides the timestamp.':
        "Reçoit les props actuelles en argument. Multiplie le compteur par 10 et remplace l'horodatage.",
    'Client-side override at {{time}}': 'Valeur remplacée côté client à {{time}}',
};

export default fr;
