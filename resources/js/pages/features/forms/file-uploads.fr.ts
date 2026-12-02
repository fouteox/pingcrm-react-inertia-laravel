import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    '{{size}} B': '{{size}} o',
    '{{size}} KB': '{{size}} Ko',
    '{{size}} MB': '{{size}} Mo',
    'File upload handling with progress tracking using useForm.': "Envoi de fichiers avec suivi de la progression, à l'aide de useForm.",
    'Upload Files': 'Envoyer des fichiers',
    'Single photo upload and multiple file uploads with progress tracking.':
        "Envoi d'une photo seule et de plusieurs fichiers, avec suivi de la progression.",
    'Photo (Single Image)': 'Photo (une seule image)',
    'Choose image...': 'Choisir une image...',
    'Remove photo': 'Retirer la photo',
    'Documents (Multiple Files)': 'Documents (plusieurs fichiers)',
    'Choose files... (max 5)': 'Choisir des fichiers... (5 au maximum)',
    'Remove {{name}}': 'Retirer {{name}}',
    'Uploading...': 'Envoi en cours...',
    Upload: 'Envoyer',
    'Upload State': "État de l'envoi",
    "Tip: If you're on a fast network, throttle it in DevTools (Network → Slow 3G) to see the progress percentage in action.":
        'Astuce : sur un réseau rapide, limitez le débit dans les DevTools (Network → Slow 3G) pour voir le pourcentage de progression évoluer.',
    'Selected Files': 'Fichiers sélectionnés',
    'Photo:': 'Photo :',
    '<label>Files: </label>{{count}} selected': '<label>Nombre de fichiers : </label>{{count}}',
    'No files selected.': 'Aucun fichier sélectionné.',
};

export default fr;
