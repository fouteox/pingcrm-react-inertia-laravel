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
        'submitted' => 'Form submitted successfully! Name: :name',
        'uploaded' => 'Uploaded :count file(s) successfully!',
        'primary_submitted' => 'Primary form submitted successfully!',
        'secondary_submitted' => 'Secondary form submitted successfully!',
        'account_created' => 'Account created for :username!',
        'dotted_submitted' => 'Form submitted successfully!',
        'favorite_added' => 'Added to favorites.',
        'favorite_removed' => 'Removed from favorites.',
        'simulated_error' => 'Simulated validation error for optimistic update rollback demo.',
        'validation' => [
            'name_required' => 'Please enter your full name.',
            'email_required' => 'We need your email address.',
            'email_invalid' => "That doesn't look like a valid email.",
            'age_required' => 'Please enter your age.',
            'age_min' => 'You must be at least 18 years old.',
            'age_max' => 'Please enter a valid age.',
            'website_invalid' => 'Please enter a valid URL (e.g., https://example.com).',
        ],
    ],

    'navigation' => [
        'method_received' => ':method request received at :time',
        'source_page' => 'This is the source page.',
        'server_greeting' => 'Hello from the server!',
        'server_item' => 'Server Item :letter',
        'redirected_back' => 'Redirected back via redirect()->back()',
        'redirected_to_route' => 'Redirected via to_route()',
        'item' => 'Item #:number',
        'preserve_fragment_redirect' => 'preserveFragment redirect',
    ],

    'data_loading' => [
        'loaded_instantly' => 'Loaded instantly',
        'always_included' => 'This prop is always included in the response.',
        'notification_at' => 'Notification at :time',
    ],

    'events' => [
        'action_completed' => 'Action completed successfully!',
        'one_shot_fired' => 'One-shot action fired!',
        'visit_callback_completed' => 'Visit callback action completed!',
    ],

    'state' => [
        'flash_success' => 'This is a flash message from the server!',
        'flash_error' => 'Something went wrong!',
        'flash_warning' => 'Please check your input.',
    ],

    'http' => [
        'hello' => 'Hello, :name!',
        'world' => 'World',
    ],

];
