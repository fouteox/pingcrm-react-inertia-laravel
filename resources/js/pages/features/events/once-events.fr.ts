import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'Inertia.once': 'Inertia.once',
    'Listen to a router event exactly once with <code>router.once()</code>. Listener auto-removes after the first invocation.':
        "Écoutez un événement du routeur une seule fois avec <code>router.once()</code>. L'écouteur se retire de lui-même après son premier appel.",
    'Register once listeners': 'Enregistrer des écouteurs once',
    'Register a listener, then trigger a visit. once(before) returns confirm() to gate the visit, then auto-removes.':
        'Enregistrez un écouteur, puis déclenchez une visite. once(before) renvoie confirm() pour autoriser ou bloquer la visite, puis se retire de lui-même.',
    'Reload page': 'Recharger la page',
    'POST action': 'Action POST',
    'Compare with router.on': 'Comparer avec router.on',
    'A plain router.on listener keeps firing until removed. Register it, then trigger multiple visits to contrast with once().':
        "Un écouteur router.on ordinaire se déclenche tant qu'il n'est pas retiré. Enregistrez-le, puis déclenchez plusieurs visites pour voir la différence avec once().",
    "Register on('before')": "Enregistrer on('before')",
    'Clear on listeners': 'Retirer les écouteurs on',
    'Fire several reloads after registering. <plain>on(before)</plain> prompts every visit until cleared. <plain>once(before)</plain> prompts the next visit, then auto-removes.':
        "Lancez plusieurs rechargements après l'enregistrement. <plain>on(before)</plain> demande confirmation à chaque visite tant qu'il n'est pas retiré. <plain>once(before)</plain> demande confirmation à la visite suivante, puis se retire de lui-même.",
    'No events yet': "Aucun événement pour l'instant",
    'Registered router.once("before") confirm listener': 'Écouteur de confirmation router.once("before") enregistré',
    'once(before) fired for {{url}}': 'once(before) déclenché pour {{url}}',
    'Allow visit to {{url}}?': 'Autoriser la visite vers {{url}} ?',
    'Registered router.once("success") listener': 'Écouteur router.once("success") enregistré',
    'once(success) fired': 'once(success) déclenché',
    'Registered router.on("before") confirm listener': 'Écouteur de confirmation router.on("before") enregistré',
    'on(before) fired for {{url}}': 'on(before) déclenché pour {{url}}',
    'Cleared all router.on listeners': 'Tous les écouteurs router.on ont été retirés',
};

export default fr;
