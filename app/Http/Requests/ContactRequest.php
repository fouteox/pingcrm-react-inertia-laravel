<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class ContactRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, list<mixed>>
     */
    public function rules(#[CurrentUser] User $authenticatedUser): array
    {
        return [
            'first_name' => ['required', 'string', 'max:25'],
            'last_name' => ['required', 'string', 'max:25'],
            'organization_id' => [
                'nullable',
                'integer',
                Rule::exists('organizations', 'id')->where(fn ($query) => $query->where('account_id', $authenticatedUser->account_id)),
            ],
            'email' => ['nullable', 'string', 'max:50', 'email'],
            'phone' => ['nullable', 'string', 'max:50'],
        ];
    }
}
