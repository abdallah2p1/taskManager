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
        // Check if column already exists
        if (!Schema::hasColumn('tasks', 'project_id')) {
            Schema::table('tasks', function (Blueprint $table) {
                $table->unsignedBigInteger('project_id')->nullable()->after('user_id');
            });
        }
        
        // Add index if it doesn't exist
        Schema::table('tasks', function (Blueprint $table) {
            if (!$this->indexExists('tasks', 'tasks_project_id_index')) {
                $table->index('project_id', 'tasks_project_id_index');
            }
        });
        
        // Add foreign key if it doesn't exist
        $connection = Schema::getConnection();
        $databaseName = $connection->getDatabaseName();
        $foreignKeyExists = $connection->select(
            "SELECT CONSTRAINT_NAME 
             FROM information_schema.KEY_COLUMN_USAGE 
             WHERE TABLE_SCHEMA = ? 
             AND TABLE_NAME = 'tasks' 
             AND CONSTRAINT_NAME = 'tasks_project_id_foreign'",
            [$databaseName]
        );
        
        if (empty($foreignKeyExists)) {
            Schema::table('tasks', function (Blueprint $table) {
                $table->foreign('project_id', 'tasks_project_id_foreign')
                      ->references('id')
                      ->on('projects')
                      ->onDelete('cascade');
            });
        }
    }
    
    /**
     * Check if an index exists on a table
     */
    private function indexExists($table, $indexName): bool
    {
        $connection = Schema::getConnection();
        $indexes = $connection->select(
            "SHOW INDEXES FROM `{$table}` WHERE Key_name = ?",
            [$indexName]
        );
        return count($indexes) > 0;
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->dropForeign('tasks_project_id_foreign');
            $table->dropIndex(['project_id']);
            $table->dropColumn('project_id');
        });
    }
};
