<?php

declare(strict_types=1);

namespace App\Http\Resources\Feature;

use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Forme de contact attendue par les pages d'exemple reprises de la démo
 * Inertia v3, distincte de ContactResource que consomme le CRM.
 *
 * @mixin Contact
 */
final class ShowcaseContactResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'organization' => $this->whenLoaded('organization', fn (): ?array => $this->organization?->only('id', 'name')),
            'is_favorite' => $this->is_favorite,
            'created_at' => $this->created_at,
        ];
    }
}
