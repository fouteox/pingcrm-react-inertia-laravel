<?php

declare(strict_types=1);

namespace App\Http\Requests\Feature;

use Illuminate\Foundation\Http\FormRequest;

final class DottedKeysRequest extends FormRequest
{
    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'user.name' => ['required', 'string', 'max:255'],
            'user.email' => ['required', 'email', 'max:255'],
            'address.street' => ['required', 'string', 'max:255'],
            'address.city' => ['required', 'string', 'max:255'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['nullable', 'string', 'max:50'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'user.name' => 'name',
            'user.email' => 'email',
            'address.street' => 'street',
            'address.city' => 'city',
        ];
    }
}
