<?php

declare(strict_types=1);

namespace App\Http\Requests\Feature;

use Illuminate\Foundation\Http\FormRequest;

final class ValidationRequest extends FormRequest
{
    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'age' => ['required', 'integer', 'min:18', 'max:120'],
            'website' => ['nullable', 'url', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => __('showcase.forms.validation.name_required'),
            'email.required' => __('showcase.forms.validation.email_required'),
            'email.email' => __('showcase.forms.validation.email_invalid'),
            'age.required' => __('showcase.forms.validation.age_required'),
            'age.min' => __('showcase.forms.validation.age_min'),
            'age.max' => __('showcase.forms.validation.age_max'),
            'website.url' => __('showcase.forms.validation.website_invalid'),
        ];
    }
}
