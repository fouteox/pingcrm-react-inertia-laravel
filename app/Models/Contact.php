<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\ContactFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Collection as BaseCollection;
use Illuminate\Support\Facades\Auth;
use Laravel\Scout\Searchable;

#[Fillable([
    'account_id',
    'organization_id',
    'first_name',
    'last_name',
    'email',
    'phone',
    'is_favorite',
])]
final class Contact extends Model
{
    /** @use HasFactory<ContactFactory> */
    use Concerns\Filterable, HasFactory, Searchable, SoftDeletes;

    /**
     * Retrieve the model for a bound value.
     *
     * @param  string|null  $field
     */
    public function resolveRouteBinding(mixed $value, mixed $field = null): static
    {
        return $this->where($field ?? 'id', $value)
            ->where('account_id', Auth::user()?->account_id)
            ->withTrashed()
            ->firstOrFail();
    }

    /** @return BelongsTo<Account, $this> */
    public function account(): BelongsTo
    {
        return $this->belongsTo(Account::class);
    }

    /** @return BelongsTo<Organization, $this> */
    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    /**
     * @return array<string, mixed>
     */
    public function toSearchableArray(): array
    {
        return [
            'id' => (string) $this->id,
            'account_id' => $this->account_id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email ?? '',
            'organization_name' => $this->organization->name ?? '',
            'created_at' => $this->created_at->timestamp ?? 0,
        ];
    }

    /**
     * toSearchableArray lit l'organisation : elle est chargée en une requête
     * pour tout le lot au lieu d'une par contact.
     *
     * @param  BaseCollection<int, static>  $models
     * @return BaseCollection<int, static>
     */
    public function makeSearchableUsing(BaseCollection $models): BaseCollection
    {
        if ($models instanceof EloquentCollection) {
            $models->loadMissing('organization');
        }

        return $models;
    }

    /**
     * La recherche qu'on écrirait sans moteur : un LIKE sur les colonnes de la
     * table. La page d'exemple Scout la compare à la recherche indexée. Le nom
     * de l'organisation vit dans une autre table et reste donc hors de portée.
     * Un % ou un _ saisi reste un joker, sur une requête déjà bornée au compte.
     *
     * @param  Builder<static>  $query
     */
    #[Scope]
    protected function whereLikeSearch(Builder $query, string $term): void
    {
        $query->where(fn (Builder $columns) => $columns
            ->whereLike('first_name', "%{$term}%")
            ->orWhereLike('last_name', "%{$term}%")
            ->orWhereLike('email', "%{$term}%"));
    }

    /** @return Attribute<string, never> */
    protected function name(): Attribute
    {
        return Attribute::make(
            get: fn (): string => $this->first_name.' '.$this->last_name,
        );
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_favorite' => 'boolean',
        ];
    }

    /** @return list<string> */
    protected function searchRelations(): array
    {
        return ['organization'];
    }

    /**
     * @param  Builder<static>  $query
     * @return Builder<static>
     */
    protected function makeAllSearchableUsing(Builder $query): Builder
    {
        return $query->with('organization');
    }
}
