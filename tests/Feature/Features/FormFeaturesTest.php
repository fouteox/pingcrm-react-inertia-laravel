<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Scout\EngineManager;
use Laravel\Scout\Engines\TypesenseEngine;

beforeEach(function () {
    Sleep::fake();
    $this->user = User::factory()->create();
    $this->actingAs($this->user);
});

it('flashes the submitted name from the useForm and Form component demos', function (string $path) {
    $this->from($path)
        ->post($path, ['name' => 'Ada Lovelace', 'email' => 'ada@example.com', 'role' => 'developer', 'subscribe' => true])
        ->assertRedirect($path)
        ->assertInertiaFlash('message', 'Form submitted successfully! Name: Ada Lovelace');
})->with(['/features/forms/use-form', '/features/forms/form-component']);

it('validates the simple form demos', function (string $path) {
    $this->post($path, ['role' => 'astronaut'])
        ->assertSessionHasErrors(['name', 'email', 'role']);
})->with(['/features/forms/use-form', '/features/forms/form-component']);

it('answers precognition requests for the Form component and account demos', function (string $path, string $field, string $invalid, string $valid) {
    $headers = ['Precognition' => 'true', 'Precognition-Validate-Only' => $field];

    $this->withHeaders($headers)->postJson($path, [$field => $invalid])
        ->assertStatus(422)
        ->assertHeader('Precognition', 'true')
        ->assertJsonValidationErrors($field);

    $this->withHeaders($headers)->postJson($path, [$field => $valid])
        ->assertSuccessfulPrecognition();
})->with([
    'form component' => ['/features/forms/form-component', 'email', 'not-an-email', 'ada@example.com'],
    'precognition' => ['/features/forms/precognition', 'username', 'ab', 'validuser'],
]);

it('creates the demo account only when the password is confirmed', function () {
    $account = ['username' => 'ada_lovelace', 'email' => 'ada@example.com', 'password' => 'correct-horse'];

    $this->post('/features/forms/precognition', [...$account, 'password_confirmation' => 'something-else'])
        ->assertSessionHasErrors('password_confirmation');

    $this->from('/features/forms/precognition')
        ->post('/features/forms/precognition', [...$account, 'password_confirmation' => 'correct-horse'])
        ->assertRedirect('/features/forms/precognition')
        ->assertInertiaFlash('message', 'Account created for ada_lovelace!');
});

it('counts the uploaded photo and files', function () {
    // Un vrai PNG d'un pixel : UploadedFile::fake()->image() demande l'extension GD, absente de la CI.
    $pixel = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=');

    $this->from('/features/forms/file-uploads')
        ->post('/features/forms/file-uploads', [
            'photo' => UploadedFile::fake()->createWithContent('avatar.png', $pixel),
            'files' => [
                UploadedFile::fake()->create('report.pdf', 100),
                UploadedFile::fake()->create('notes.txt', 10),
            ],
        ])
        ->assertRedirect('/features/forms/file-uploads')
        ->assertInertiaFlash('message', 'Uploaded 3 file(s) successfully!');
});

it('rejects uploads that break the demo limits', function () {
    $this->post('/features/forms/file-uploads', [
        'photo' => UploadedFile::fake()->create('document.pdf', 10),
        'files' => array_fill(0, 6, UploadedFile::fake()->create('note.txt', 1)),
    ])->assertSessionHasErrors(['photo', 'files']);
});

it('reports an oversized document under its own index', function () {
    $this->post('/features/forms/file-uploads', [
        'files' => [
            UploadedFile::fake()->create('notes.txt', 10),
            UploadedFile::fake()->create('scan.pdf', 5121),
        ],
    ])
        ->assertSessionHasErrors(['files.1' => 'The document field must not be greater than 5120 kilobytes.'])
        ->assertSessionDoesntHaveErrors(['files', 'files.0']);
});

it('returns the custom messages of the validation demo', function () {
    $this->post('/features/forms/validation', ['email' => 'nope', 'age' => 12, 'website' => 'not a url'])
        ->assertSessionHasErrors([
            'name' => 'Please enter your full name.',
            'email' => "That doesn't look like a valid email.",
            'age' => 'You must be at least 18 years old.',
            'website' => 'Please enter a valid URL (e.g., https://example.com).',
        ]);

    $this->from('/features/forms/validation')
        ->post('/features/forms/validation', ['name' => 'Ada', 'email' => 'ada@example.com', 'age' => 36])
        ->assertInertiaFlash('message', 'Primary form submitted successfully!');
});

it('keeps the secondary form errors in their own error bag', function () {
    $this->post('/features/forms/validation/secondary', ['body' => 'short'])
        ->assertSessionHasErrorsIn('secondaryForm', ['title', 'body']);

    $this->from('/features/forms/validation')
        ->post('/features/forms/validation/secondary', ['title' => 'Hello', 'body' => 'Long enough body.'])
        ->assertInertiaFlash('message', 'Secondary form submitted successfully!');
});

it('echoes the nested data built from dotted keys', function () {
    $data = [
        'user' => ['name' => 'Ada', 'email' => 'ada@example.com'],
        'address' => ['street' => '1 Analytical Way', 'city' => 'London'],
        'tags' => ['math', 'engines'],
    ];

    $this->from('/features/forms/dotted-keys')
        ->post('/features/forms/dotted-keys', $data)
        ->assertRedirect('/features/forms/dotted-keys')
        ->assertInertiaFlash('message', 'Form submitted successfully!')
        ->assertInertiaFlash('parsedData', $data);

    $this->post('/features/forms/dotted-keys', [])
        ->assertSessionHasErrors(['user.name', 'user.email', 'address.street', 'address.city']);
});

it('lists the ten most recent contacts of the account for optimistic updates', function () {
    Contact::factory()->count(12)->for($this->user->account)->create();
    Contact::factory()->count(3)->create();

    $this->get('/features/forms/optimistic-updates')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('contacts', 10)
            ->has('contacts.0', fn (Assert $assert) => $assert
                ->hasAll(['id', 'first_name', 'last_name', 'email', 'phone', 'is_favorite', 'created_at'])
            )
            ->where('contacts', fn ($contacts) => collect($contacts)->pluck('id')->diff($this->user->account->contacts()->pluck('id'))->isEmpty())
        );
});

it('toggles a favorite without touching the search index', function () {
    config()->set('scout.driver', 'typesense');
    $engine = Mockery::mock(TypesenseEngine::class);
    $engine->shouldNotReceive('update', 'delete');
    app(EngineManager::class)->extend('typesense', fn () => $engine);

    $contact = Contact::withoutSyncingToSearch(
        fn () => Contact::factory()->for($this->user->account)->create(['is_favorite' => false])
    );
    $revision = $this->user->account->fresh()->search_revision;

    $this->from('/features/forms/optimistic-updates')
        ->post("/features/forms/optimistic-toggle/{$contact->id}")
        ->assertRedirect('/features/forms/optimistic-updates')
        ->assertInertiaFlash('message', 'Added to favorites.');

    expect($contact->fresh()->is_favorite)->toBeTrue()
        ->and($this->user->account->fresh()->search_revision)->toBe($revision);

    $this->post("/features/forms/optimistic-toggle/{$contact->id}")
        ->assertInertiaFlash('message', 'Removed from favorites.');

    expect($contact->fresh()->is_favorite)->toBeFalse();
});

it('leaves the favorite untouched when the demo simulates an error', function () {
    $contact = Contact::factory()->for($this->user->account)->create(['is_favorite' => false]);

    $this->post("/features/forms/optimistic-toggle/{$contact->id}", ['simulate_error' => true])
        ->assertSessionHasErrors('contact');

    expect($contact->fresh()->is_favorite)->toBeFalse();
});

it('never toggles a contact of another account', function () {
    $contact = Contact::factory()->create(['is_favorite' => false]);

    $this->post("/features/forms/optimistic-toggle/{$contact->id}")->assertNotFound();

    expect($contact->fresh()->is_favorite)->toBeFalse();
});

it('gives the wayfinder playground a contact of the account', function () {
    Contact::factory()->create();
    $contact = Contact::factory()->for($this->user->account)->create();

    $this->get('/features/forms/wayfinder')
        ->assertInertia(fn (Assert $assert) => $assert->where('sampleContact.id', $contact->id));
});

it('has no wayfinder playground contact to show on an empty account', function () {
    $this->get('/features/forms/wayfinder')->assertNotFound();
});
