<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const array TABLES = ['contacts', 'organizations'];

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        foreach (self::TABLES as $name) {
            Schema::table($name, function (Blueprint $table) {
                $table->dropColumn(['address', 'city', 'region', 'country', 'postal_code']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        foreach (self::TABLES as $name) {
            Schema::table($name, function (Blueprint $table) {
                $table->string('address', 150)->nullable();
                $table->string('city', 50)->nullable();
                $table->string('region', 50)->nullable();
                $table->string('country', 2)->nullable();
                $table->string('postal_code', 25)->nullable();
            });
        }
    }
};
