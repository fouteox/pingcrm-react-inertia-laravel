<?php

declare(strict_types=1);

namespace App\Http\Requests\Feature;

use Illuminate\Foundation\Http\FormRequest;

final class FileUploadRequest extends FormRequest
{
    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'photo' => ['nullable', 'image', 'max:2048'],
            'files' => ['nullable', 'array', 'max:5'],
            'files.*' => ['file', 'max:5120'],
        ];
    }

    /**
     * Sans ce nom, le message d'un document refusé citerait « files.1 ».
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'files.*' => 'document',
        ];
    }
}
