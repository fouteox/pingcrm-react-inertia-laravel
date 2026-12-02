<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Number of indexed models once users have left the search index.
     */
    private const int INDEXED_MODELS = 2;

    private const string RETIRED_MODEL = 'App\Models\User';

    /**
     * Search checkpoints persisted before this release count stages over three
     * indexed models. Restart pending account projections from their first stage,
     * and drop what a candidate generation recorded for the retired users index.
     */
    public function up(): void
    {
        DB::table('accounts')->whereNotNull('search_projection_revision')->update([
            'search_projection_revision' => null,
            'search_projection_stage' => 0,
            'search_projection_id' => 0,
            'search_projection_upper_id' => null,
        ]);

        DB::table('search_generation_changes')->where('model_class', self::RETIRED_MODEL)->delete();

        DB::table('search_index_manifest')->where('created_collections', '>', self::INDEXED_MODELS)
            ->update(['created_collections' => self::INDEXED_MODELS]);

        DB::table('search_index_manifest')->where('stage', '>=', self::INDEXED_MODELS)
            ->update(['stage' => self::INDEXED_MODELS, 'last_id' => 0, 'upper_id' => null]);
    }

    /**
     * Reset checkpoints only make projections restart: there is nothing to restore.
     */
    public function down(): void {}
};
