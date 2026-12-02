<?php

declare(strict_types=1);

namespace App\Http\Requests\Feature;

use Illuminate\Foundation\Http\FormRequest;

final class ValidationErrorBagRequest extends FormRequest
{
    protected $errorBag = 'secondaryForm';

    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'body' => ['required', 'string', 'min:10'],
        ];
    }
}
