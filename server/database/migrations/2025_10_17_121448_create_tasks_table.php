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
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade')->index();
            $table->string('title');
            $table->string('description')->nullable();
            $table->enum('priority', ['low', 'medium', 'high'])->index();
            $table->enum('status', ['open', 'in_progress', 'done'])->index();
            $table->date('due_date')->nullable()->index();
            $table->timestamps();
        });
    }           


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
