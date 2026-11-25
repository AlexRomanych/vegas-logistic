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
        Schema::table('models', function (Blueprint $table) {
            $table->string('side_width')->nullable()->comment('Ширина бортов.46');
            $table->string('size_decrease')->nullable()->comment('Уменьшение размера.47');
            $table->string('base_composition_format')->nullable()->comment('Форматка состав мягкого элемента.48');
            $table->string('cover_height_format')->nullable()->comment('Форматка высота чехла.49');
            $table->string('size_format')->nullable()->comment('Форматка размер.50');
            $table->string('base_block_format')->nullable()->comment('Форматка базовый блок.51');
            $table->string('side_height_format')->nullable()->comment('Форматка высота бортов.52');
            $table->string('side_width_format')->nullable()->comment('Форматка ширина бортов.53');
            $table->string('tor_width_format')->nullable()->comment('Форматка ширина торца.54');
            $table->string('kdch_format')->nullable()->comment('Номер КДЧ (ф).55');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('models', function (Blueprint $table) {
            $table->dropColumn([
                'side_width',
                'size_decrease',
                'base_composition_format',
                'cover_height_format',
                'size_format',
                'base_block_format',
                'side_height_format',
                'side_width_format',
                'tor_width_format',
                'kdch_format',
            ]);
        });
    }
};
