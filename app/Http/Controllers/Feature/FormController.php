<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use App\Http\Requests\Feature\DottedKeysRequest;
use App\Http\Requests\Feature\FileUploadRequest;
use App\Http\Requests\Feature\PrecognitionRequest;
use App\Http\Requests\Feature\SimpleFormRequest;
use App\Http\Requests\Feature\ValidationErrorBagRequest;
use App\Http\Requests\Feature\ValidationRequest;
use App\Http\Resources\Feature\ShowcaseContactResource;
use App\Models\Contact;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Illuminate\Support\Sleep;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

final class FormController extends Controller
{
    public function useForm(): Response
    {
        return Inertia::render('features/forms/use-form');
    }

    public function submitUseForm(SimpleFormRequest $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.forms.submitted', ['name' => $request->validated('name')]))->back();
    }

    public function formComponent(): Response
    {
        return Inertia::render('features/forms/form-component');
    }

    public function submitFormComponent(SimpleFormRequest $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.forms.submitted', ['name' => $request->validated('name')]))->back();
    }

    public function fileUploads(): Response
    {
        return Inertia::render('features/forms/file-uploads');
    }

    public function submitFileUploads(FileUploadRequest $request): RedirectResponse
    {
        $count = count((array) $request->file('files', [])) + ($request->hasFile('photo') ? 1 : 0);

        return Inertia::flash('message', __('showcase.forms.uploaded', ['count' => $count]))->back();
    }

    public function validation(): Response
    {
        return Inertia::render('features/forms/validation');
    }

    public function submitValidation(ValidationRequest $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.forms.primary_submitted'))->back();
    }

    public function submitValidationSecondary(ValidationErrorBagRequest $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.forms.secondary_submitted'))->back();
    }

    public function precognition(): Response
    {
        return Inertia::render('features/forms/precognition');
    }

    public function storeAccount(PrecognitionRequest $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.forms.account_created', ['username' => $request->validated('username')]))->back();
    }

    public function optimisticUpdates(#[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/forms/optimistic-updates', [
            'contacts' => ShowcaseContactResource::collection(
                Contact::query()
                    ->where('account_id', $authenticatedUser->account_id)
                    ->latest()
                    ->orderByDesc('id')
                    ->limit(10)
                    ->get()
            ),
        ]);
    }

    public function useFormContext(): Response
    {
        return Inertia::render('features/forms/use-form-context');
    }

    public function dottedKeys(): Response
    {
        return Inertia::render('features/forms/dotted-keys');
    }

    public function submitDottedKeys(DottedKeysRequest $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.forms.dotted_submitted'))
            ->flash('parsedData', $request->validated())
            ->back();
    }

    public function wayfinder(#[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/forms/wayfinder', [
            'sampleContact' => new ShowcaseContactResource(
                Contact::query()->where('account_id', $authenticatedUser->account_id)->orderBy('id')->firstOrFail()
            ),
        ]);
    }

    #[Authorize('update', 'contact')]
    public function toggleFavorite(Request $request, Contact $contact): RedirectResponse
    {
        Sleep::for(1)->second();

        if ($request->boolean('simulate_error')) {
            throw ValidationException::withMessages([
                'contact' => __('showcase.forms.simulated_error'),
            ]);
        }

        // Le favori n'est pas indexé : la mise à jour ne doit ni resynchroniser
        // Typesense ni ouvrir une révision de recherche.
        Contact::withoutSyncingToSearch(fn () => $contact->update(['is_favorite' => ! $contact->is_favorite]));

        return Inertia::flash('message', __($contact->is_favorite ? 'showcase.forms.favorite_added' : 'showcase.forms.favorite_removed'))->back();
    }
}
