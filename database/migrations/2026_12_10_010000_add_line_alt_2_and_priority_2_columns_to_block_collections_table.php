<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('block_collections', function (Blueprint $table) {
            $table
                ->integer('line_alt_2')
                ->nullable()
                ->comment('Альтернативная линия 2 для производства блоков');

            $table
                ->integer('priority_3')
                ->nullable(false)
                ->default(0)
                ->comment('Приоритет выполнения на линии 3');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('block_collections', function (Blueprint $table) {
            $table->dropColumn(['line_alt_2', 'priority_3']);
        });
    }
};
