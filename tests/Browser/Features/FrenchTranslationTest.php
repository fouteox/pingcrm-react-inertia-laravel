<?php

declare(strict_types=1);

use App\Models\User;

it('renders the body of a feature page in French from the catalog shipped with the page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/use-form')
        ->withLocale('fr-FR')
        ->assertSee('Formulaire de démonstration')
        ->assertSee("Remplissez le formulaire pour voir l'état réactif changer en temps réel.")
        ->assertSee('Envoyer avec transform')
        ->assertDontSee('Fill out the form')
        ->assertNoJavaScriptErrors();
});

it('translates sentences that carry inline elements', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/data-loading/deferred-props')
        ->withLocale('fr-FR')
        ->assertSee("Groupe par défaut, délai d'environ 800 ms.")
        ->assertSeeIn('[data-slot="card-description"] code', 'Inertia::defer()')
        ->assertSee('Chargée instantanément')
        ->assertNoJavaScriptErrors();
});

it('answers a French visitor with French server messages', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/state/flash-data')
        ->withLocale('fr-FR')
        ->click('Flash de succès')
        ->assertSee('Ceci est un message flash du serveur !')
        ->assertNoJavaScriptErrors();
});

it('keeps the English text when the visitor reads English', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/data-loading/deferred-props')
        ->assertSee('Default group, ~800ms delay.')
        ->assertSee('Loaded instantly')
        ->assertDontSee('Groupe par défaut')
        ->assertNoJavaScriptErrors();
});
