<?php

declare(strict_types=1);

return [

    /*
    |--------------------------------------------------------------------------
    | Démonstrations de la méthode QUERY
    |--------------------------------------------------------------------------
    |
    | Tous les hébergeurs et proxys n'acceptent pas encore la méthode HTTP
    | QUERY : les pages d'exemple qui l'utilisent peuvent donc être masquées.
    |
    */

    'query_method' => (bool) env('DEMO_QUERY_METHOD', true),

    'reset' => [
        'lock_seconds' => (int) env('DEMO_RESET_LOCK_SECONDS', 600),
        'database_lock_timeout_seconds' => (int) env('DEMO_RESET_DB_LOCK_TIMEOUT_SECONDS', 10),
        'database_transaction_timeout_seconds' => (int) env('DEMO_RESET_DB_TRANSACTION_TIMEOUT_SECONDS', 120),
        'transaction_attempts' => (int) env('DEMO_RESET_TRANSACTION_ATTEMPTS', 3),
    ],
];
