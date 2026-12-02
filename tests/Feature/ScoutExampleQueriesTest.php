<?php

declare(strict_types=1);

use App\Models\Account;
use App\Models\Contact;
use App\Models\Organization;
use App\Support\ScoutExampleQueries;

beforeEach(function () {
    $this->account = Account::create(['name' => 'Acme Corporation']);
    $this->examples = new ScoutExampleQueries;
});

function scoutExampleContact(Account $account, string $firstName, string $lastName, string $email, ?string $organization = null): Contact
{
    return Contact::factory()->for($account)->create([
        'first_name' => $firstName,
        'last_name' => $lastName,
        'email' => $email,
        'organization_id' => $organization === null ? null : Organization::factory()->for($account)->create(['name' => $organization])->id,
    ]);
}

it('builds one example of each kind, from distinct contacts when the account has enough', function () {
    scoutExampleContact($this->account, 'Clarissa', 'Ullrich', 'clarissa@acme.test', 'Mayert Group');
    scoutExampleContact($this->account, 'Dustin', 'Gleason', 'dustin@acme.test', 'Eichmann-Howe');
    scoutExampleContact($this->account, 'Tommie', 'Bernhard', 'tommie@acme.test', 'Greenholt, Littel and Sauer');
    scoutExampleContact($this->account, 'Ashleigh', 'Luettgen', 'ashleigh@example.net');

    expect($this->examples->for($this->account->id))->toBe([
        ['kind' => 'typo', 'query' => 'Clairssa', 'source' => 'Clarissa'],
        ['kind' => 'organization', 'query' => 'Greenholt', 'source' => 'Greenholt, Littel and Sauer'],
        ['kind' => 'full-name', 'query' => 'Dustin Gleason', 'source' => 'Dustin Gleason'],
        ['kind' => 'fragment', 'query' => 'example.net', 'source' => 'ashleigh@example.net'],
    ]);
});

it('swaps two different letters and leaves short or composite first names aside', function (string $firstName, ?string $typo) {
    scoutExampleContact($this->account, $firstName, 'Doe', 'someone@acme.test');

    $example = collect($this->examples->for($this->account->id))->firstWhere('kind', 'typo');

    expect($example['query'] ?? null)->toBe($typo);
})->with([
    'middle letters' => ['Dustin', 'Dutsin'],
    'doubled letter' => ['Abbey', 'Abeby'],
    'accented letters' => ['Jérôme', 'Jéôrme'],
    'too short' => ['Anna', null],
    'composite' => ['Jo-Ann', null],
]);

it('only keeps a typo or an organization word the LIKE cannot find', function () {
    scoutExampleContact($this->account, 'Brian', 'Mayert', 'brian@acme.test', 'Mayert Group');
    scoutExampleContact($this->account, 'Zoe', 'Biran', 'zoe@acme.test');
    scoutExampleContact($this->account, 'Dustin', 'Gleason', 'dustin@acme.test', 'Corkery LLC');

    expect($this->examples->for($this->account->id))->toBe([
        ['kind' => 'typo', 'query' => 'Dutsin', 'source' => 'Dustin'],
        ['kind' => 'organization', 'query' => 'Corkery', 'source' => 'Corkery LLC'],
        ['kind' => 'full-name', 'query' => 'Brian Mayert', 'source' => 'Brian Mayert'],
        ['kind' => 'fragment', 'query' => 'acme.test', 'source' => 'zoe@acme.test'],
    ]);
});

it('skips the words every organization shares and reuses a contact when the account has few', function () {
    scoutExampleContact($this->account, 'Zoe', 'Doe', 'zoe@acme.test', 'Sons and Group LLC');

    expect($this->examples->for($this->account->id))->toBe([
        ['kind' => 'full-name', 'query' => 'Zoe Doe', 'source' => 'Zoe Doe'],
        ['kind' => 'fragment', 'query' => 'acme.test', 'source' => 'zoe@acme.test'],
    ]);
});

it('ignores the contacts of other accounts and of the trash', function () {
    scoutExampleContact(Account::create(['name' => 'Globex Corporation']), 'Clarissa', 'Ullrich', 'clarissa@globex.test', 'Mayert Group');
    scoutExampleContact($this->account, 'Dustin', 'Gleason', 'dustin@acme.test')->delete();

    expect($this->examples->for($this->account->id))->toBe([]);
});
