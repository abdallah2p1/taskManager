<?php
//6|H81yCh1uonfMGgvMG0v7fnXq32xw984Cg6VY8dskb1990eea

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\UserController;
use App\Http\Controllers\Api\V1\TaskController;
use App\Http\Controllers\Api\V1\ProjectController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware(['auth:sanctum', 'cors']);


Route::group(['prefix' => 'V1' , 'namespace' => 'App\Http\Controllers\Api\V1', 'middleware' => 'cors'] , function(){
    // User routes
    Route::apiResource('users' , UserController::class)->middleware('auth:sanctum');
    Route::post('users/register', [UserController::class, 'register']);
    Route::post('users/login', [UserController::class, 'login']);
    Route::post('users/logout', [UserController::class, 'logout'])->middleware('auth:sanctum');

    // Project routes
    Route::apiResource('projects' , ProjectController::class)->middleware('auth:sanctum');
    
    // Nested project tasks routes
    Route::get('projects/{project}/tasks', [ProjectController::class, 'tasks'])->middleware('auth:sanctum');
    
    // Task routes
    Route::apiResource('tasks' , TaskController::class)->middleware('auth:sanctum');
    Route::post('tasks/bulk', [TaskController::class, 'bulkStore'])->middleware('auth:sanctum');
});