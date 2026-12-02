<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Messages serveur des pages d'exemple
|--------------------------------------------------------------------------
|
| Flash, erreurs de validation et textes de props émis par les contrôleurs
| App\Http\Controllers\Feature. Comme tout groupe PHP, ils restent côté
| serveur et n'entrent pas dans le catalogue envoyé au navigateur.
|
*/

return [

    'forms' => [
        'submitted' => 'Formulaire envoyé avec succès ! Nom : :name',
        'uploaded' => ':count fichier(s) envoyé(s) avec succès !',
        'primary_submitted' => 'Premier formulaire envoyé avec succès !',
        'secondary_submitted' => 'Second formulaire envoyé avec succès !',
        'account_created' => 'Compte créé pour :username !',
        'dotted_submitted' => 'Formulaire envoyé avec succès !',
        'favorite_added' => 'Ajouté aux favoris.',
        'favorite_removed' => 'Retiré des favoris.',
        'simulated_error' => "Erreur de validation simulée, pour montrer l'annulation d'une mise à jour optimiste.",
        'validation' => [
            'name_required' => 'Indiquez votre nom complet.',
            'email_required' => 'Nous avons besoin de votre adresse e-mail.',
            'email_invalid' => 'Cette adresse e-mail ne semble pas valide.',
            'age_required' => 'Indiquez votre âge.',
            'age_min' => 'Vous devez avoir au moins 18 ans.',
            'age_max' => 'Indiquez un âge valide.',
            'website_invalid' => 'Indiquez une URL valide, par exemple https://example.com.',
        ],
    ],

    'navigation' => [
        'method_received' => 'Requête :method reçue à :time',
        'source_page' => 'Ceci est la page source.',
        'server_greeting' => 'Bonjour de la part du serveur !',
        'server_item' => 'Élément serveur :letter',
        'redirected_back' => 'Redirigé en arrière par redirect()->back()',
        'redirected_to_route' => 'Redirigé par to_route()',
        'item' => 'Élément n° :number',
        'preserve_fragment_redirect' => 'redirection preserveFragment',
    ],

    'data_loading' => [
        'loaded_instantly' => 'Chargée instantanément',
        'always_included' => 'Cette prop est toujours incluse dans la réponse.',
        'notification_at' => 'Notification à :time',
    ],

    'events' => [
        'action_completed' => 'Action terminée avec succès !',
        'one_shot_fired' => 'Action à usage unique déclenchée !',
        'visit_callback_completed' => 'Action des callbacks de visite terminée !',
    ],

    'state' => [
        'flash_success' => 'Ceci est un message flash du serveur !',
        'flash_error' => "Une erreur s'est produite !",
        'flash_warning' => 'Vérifiez votre saisie.',
    ],

    'http' => [
        'hello' => 'Bonjour, :name !',
        'world' => 'tout le monde',
    ],

];
