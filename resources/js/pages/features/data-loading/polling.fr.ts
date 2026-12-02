import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Periodic data refreshing with <code>usePoll()</code>. The <code>mode</code> option controls how concurrent requests are handled when responses take longer than the interval.':
        "Rafraîchissement périodique des données avec <code>usePoll()</code>. L'option <code>mode</code> décide du sort des requêtes concurrentes quand les réponses mettent plus longtemps que l'intervalle.",
    'Polling Controls': 'Commandes du polling',
    'Server sleeps 500-3000ms per request so you can see the modes diverge.':
        'Le serveur attend entre 500 et 3000 ms à chaque requête, pour que la différence entre les modes se voie.',
    'Stop Polling': 'Arrêter le polling',
    'Start Polling': 'Démarrer le polling',
    Active: 'Actif',
    Stopped: 'Arrêté',
    Mode: 'Mode',
    'Default. Requests fire every interval, may stack up.': "Par défaut. Une requête part à chaque intervalle, et elles peuvent s'accumuler.",
    'Aborts the in-flight request before starting the next.': 'Annule la requête en cours avant de lancer la suivante.',
    'Waits the interval after each response. No overlap.': "Attend l'intervalle après chaque réponse. Aucun chevauchement.",
    'Poll count:': 'Nombre de requêtes :',
    'In flight:': 'En cours :',
    '<strong>Tip:</strong> With <plain>overlap</plain> and a slow server, watch <em>In flight</em> climb past 1. <plain>cancel</plain> keeps it at 1 by aborting, <plain>rest</plain> keeps it at 1 by waiting the interval after each response.':
        "<strong>Astuce :</strong> avec <plain>overlap</plain> et un serveur lent, regardez <em>En cours</em> dépasser 1. <plain>cancel</plain> le maintient à 1 en annulant la requête, <plain>rest</plain> le maintient à 1 en attendant l'intervalle après chaque réponse.",
    'Live Data': 'Données en direct',
    'These values refresh from the server on each poll cycle.': 'Le serveur renvoie ces valeurs à chaque cycle de polling.',
    'Server Time': 'Heure du serveur',
    'Random Number': 'Nombre aléatoire',
    'Contact Count': 'Nombre de contacts',
    'Background Tabs': 'Onglets en arrière-plan',
    'The <code>background</code> option controls polling while the tab is hidden. Start all three, switch to another tab for a few seconds, then come back.':
        "L'option <code>background</code> règle le polling quand l'onglet est masqué. Démarrez les trois, passez sur un autre onglet quelques secondes, puis revenez.",
    'Stop Background Polls': 'Arrêter le polling en arrière-plan',
    'Start Background Polls': 'Démarrer le polling en arrière-plan',
    'Each poll runs every second.': 'Chaque polling interroge le serveur toutes les secondes.',
    'Default. Polls at 10% of the rate while hidden.': "Par défaut. Le polling tombe à 10 % de sa cadence quand l'onglet est masqué.",
    'Stops while hidden and resumes when you come back.': "S'arrête quand l'onglet est masqué et reprend à votre retour.",
    'Keeps polling at the full rate.': 'Continue le polling à pleine cadence.',
    'Total:': 'Total :',
    'While hidden:': 'Onglet masqué :',
};

export default fr;
