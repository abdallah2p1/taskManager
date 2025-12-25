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
        // First, delete any tasks without a project_id (orphaned tasks)
        \DB::table('tasks')->whereNull('project_id')->delete();
        
        // Then make the column NOT NULL using raw SQL
        \DB::statement('ALTER TABLE `tasks` MODIFY COLUMN `project_id` BIGINT UNSIGNED NOT NULL');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Make the column nullable again using raw SQL
        \DB::statement('ALTER TABLE `tasks` MODIFY COLUMN `project_id` BIGINT UNSIGNED NULL');
    }
};
