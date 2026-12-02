<?php

declare(strict_types=1);

namespace App\Data;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

/**
 * Une page de résultats de recherche et ce que le moteur dit de sa réponse.
 * Seul Typesense mesure son temps de recherche et surligne les passages
 * trouvés : les autres moteurs laissent ces deux champs vides.
 *
 * @template TModel of Model
 */
final readonly class SearchInsights
{
    /**
     * @param  Collection<int, TModel>  $models
     * @param  array<int, array<string, list<array{text: string, match: bool}>>>  $highlights  Passages surlignés par clé de modèle, puis par champ indexé.
     */
    public function __construct(
        public Collection $models,
        public int $total,
        public ?int $searchTimeMs = null,
        public array $highlights = [],
    ) {}
}
