import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'A new version of this app is available. Reload to get the latest assets.':
        'Une nouvelle version de cette application est disponible. Rechargez la page pour obtenir les derniers assets.',
    'Reload now': 'Recharger maintenant',
    Dismiss: 'Ignorer',
    'The cancelable <code>location</code> event fires before Inertia forces a full-page visit. Cancel it to intercept asset version changes with your own UI instead of a hard reload.':
        "L'événement annulable <code>location</code> se déclenche avant qu'Inertia ne force une visite pleine page. Annulez-le pour intercepter les changements de version des assets avec votre propre interface, au lieu d'un rechargement complet.",
    'Simulate a Deployment': 'Simuler un déploiement',
    'The server reports a different asset version, triggering a 409 location visit.':
        'Le serveur annonce une autre version des assets, ce qui déclenche une visite location en 409.',
    'Deploy new version': 'Déployer une nouvelle version',
    "The asset version usually changes on its own after a deploy, since Inertia derives it from your compiled assets. Here we set it by hand with <code>Inertia::version('new-asset-version-hash')</code> to fake a deploy. The stale version triggers a reload, which our listener cancels in favor of the banner above.":
        "La version des assets change d'ordinaire toute seule après un déploiement, puisqu'Inertia la déduit de vos assets compilés. Ici, nous la fixons à la main avec <code>Inertia::version('new-asset-version-hash')</code> pour simuler un déploiement. La version périmée déclenche un rechargement, que notre écouteur annule au profit du bandeau ci-dessus.",
    'Server (EventController):': 'Serveur (EventController) :',
    'Intercepting the Event': "Intercepter l'événement",
    'Listen for location and preventDefault on a version change.': "Écoutez location et appelez preventDefault lors d'un changement de version.",
    '<code>versionChange</code> is <code>true</code> for asset version mismatches and <code>false</code> for explicit <code>Inertia::location()</code> redirects. Background requests (<code>router.reload()</code>, polling) no longer force a reload on version change; new assets are picked up on the next user-initiated visit.':
        "<code>versionChange</code> vaut <code>true</code> quand la version des assets ne correspond plus, et <code>false</code> pour les redirections explicites <code>Inertia::location()</code>. Les requêtes d'arrière-plan (<code>router.reload()</code>, polling) ne forcent plus de rechargement lors d'un changement de version : les nouveaux assets sont récupérés à la prochaine visite lancée par l'utilisateur.",
    '<code>location</code> events captured on this page.': 'Événements <code>location</code> captés sur cette page.',
    'Deploy a new version to see the event fire.': "Déployez une nouvelle version pour voir l'événement se déclencher.",
    'location event (versionChange: {{versionChange}})': 'événement location (versionChange: {{versionChange}})',
};

export default fr;
