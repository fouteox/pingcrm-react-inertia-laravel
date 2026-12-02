<?php

declare(strict_types=1);

use App\Models\User;

it('renders the file uploads demo page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/file-uploads')
        ->assertSee('File Uploads')
        ->assertSee('Upload State')
        ->assertNoJavaScriptErrors();
});
