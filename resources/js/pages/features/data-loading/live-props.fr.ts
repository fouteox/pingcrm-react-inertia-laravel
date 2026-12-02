import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'For the Laravel Echo way, with a private channel, a queued job and the <code>useEcho</code> hook, see the <demo>Reverb Demo</demo>.':
        'Pour la façon Laravel Echo, avec un canal privé, un job en file et le hook <code>useEcho</code>, voyez la <demo>démo de Reverb</demo>.',
    "Props that refresh themselves when a broadcast event fires, delivered here over Laravel Reverb. Every visitor listens on the same public channel, so open this page in a second tab, or just watch other visitors' votes come in.":
        "Des props qui se rafraîchissent d'elles-mêmes quand un événement est diffusé, ici par Laravel Reverb. Tous les visiteurs écoutent le même canal public : ouvrez cette page dans un second onglet, ou regardez simplement arriver les votes des autres visiteurs.",
    'Shared Poll': 'Sondage partagé',
    'A vote broadcasts <code>VoteCast</code>, and every page on the channel reloads its <code>votes</code> and <code>yourVote</code> props. The latter is resolved for each visitor, which a value carried by the event could not be.':
        "Un vote diffuse <code>VoteCast</code>, et chaque page du canal recharge ses props <code>votes</code> et <code>yourVote</code>. La seconde est résolue pour chaque visiteur, ce qu'une valeur transportée par l'événement ne permettrait pas.",
    vote: 'vote',
    votes: 'votes',
    'You are <strong>{{visitor}}</strong>.': 'Vous êtes <strong>{{visitor}}</strong>.',
    'Your vote: <strong>{{framework}}</strong>. Voting again moves it.': 'Votre vote : <strong>{{framework}}</strong>. Voter de nouveau le déplace.',
    "You haven't voted yet.": "Vous n'avez pas encore voté.",
    'Vote {{framework}}': 'Voter pour {{framework}}',
    'Refreshing...': 'Rafraîchissement...',
    'Skip this tab: {{state}}': 'Ignorer cet onglet : {{state}}',
    On: 'activé',
    Off: 'désactivé',
    'Broadcasts with <plain>toOthers()</plain>, so only other tabs and visitors refresh.':
        'Diffuse avec <plain>toOthers()</plain> : seuls les autres onglets et les autres visiteurs se rafraîchissent.',
    'Broadcast Values': 'Valeurs diffusées',
    '<code>ReactionAdded</code> carries the new counts with <code>Inertia::broadcastProps()</code>, so pages write them in without making a request.':
        '<code>ReactionAdded</code> transporte les nouveaux compteurs grâce à <code>Inertia::broadcastProps()</code> : les pages les inscrivent sans faire de requête.',
    'Send a {{reaction}}': 'Envoyer la réaction « {{reaction}} »',
    'thumbs up': 'pouce levé',
    'party popper': 'cotillons',
    heart: 'cœur',
    rocket: 'fusée',
    'Requests made for <code>reactions</code>: <num>{{requests}}</num>': 'Requêtes faites pour <code>reactions</code> : <num>{{requests}}</num>',
    Throttling: 'Limitation',
    'Each live prop refreshes at most once per second by default. Events that arrive in between are collected into the next request.':
        'Par défaut, chaque prop en direct se rafraîchit au plus une fois par seconde. Les événements arrivés entre-temps sont regroupés dans la requête suivante.',
    'Send 20 Events': 'Envoyer 20 événements',
    'One every 200ms, for everyone on the page.': 'Un toutes les 200 ms, pour toutes les personnes présentes sur la page.',
    'Events received: <num>{{events}}</num>': 'Événements reçus : <num>{{events}}</num>',
    'Default throttle of one second.': "Limitation par défaut, d'une seconde.",
    'Its own throttle of three seconds.': 'Sa propre limitation, de trois secondes.',
    'Value: <num>{{value}}</num> · Requests: <num>{{requests}}</num>': 'Valeur : <num>{{value}}</num> · Requêtes : <num>{{requests}}</num>',
    'Live Events': 'Événements en direct',
    'Inertia fires a <code>live</code> event before each refresh, with the props, channel, event name and payload. This page listens to notice what other visitors did, and the refresh goes ahead as usual. Returning <code>false</code> would cancel it.':
        "Inertia émet un événement <code>live</code> avant chaque rafraîchissement, avec les props, le canal, le nom de l'événement et le payload. Cette page l'écoute pour signaler ce qu'ont fait les autres visiteurs, et le rafraîchissement se poursuit normalement. Renvoyer <code>false</code> l'annulerait.",
    'Vote or react from another browser, or a private window, to see a notice pop up.':
        'Votez ou réagissez depuis un autre navigateur, ou une fenêtre privée, pour voir apparaître une notification.',
    'Event Log': 'Journal des événements',
    'Broadcast events this tab received, newest first.': 'Événements diffusés reçus par cet onglet, du plus récent au plus ancien.',
    you: 'vous',
    'carried values': 'valeurs transportées',
    'Nothing yet. Vote, react, or send a burst.': "Rien pour l'instant. Votez, réagissez ou envoyez une rafale.",
    '{{visitor}} voted {{framework}}': '{{visitor}} a voté pour {{framework}}',
    '{{visitor}} sent a {{reaction}}': '{{visitor}} a envoyé la réaction « {{reaction}} »',
};

export default fr;
