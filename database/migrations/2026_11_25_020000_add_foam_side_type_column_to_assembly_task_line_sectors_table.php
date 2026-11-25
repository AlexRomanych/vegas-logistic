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
        Schema::table('assembly_task_line_sectors', function (Blueprint $table) {
            $table->string('detail_type')->nullable()->comment('Тип боковины: s - side (бок), t - tor (торец), l - layer (настил)');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('assembly_task_line_sectors', function (Blueprint $table) {
            $table->dropColumn([
                'detail_type',
            ]);
        });
    }
};
