<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Project;
use App\Models\Task;
use App\Http\Resources\V1\ProjectResource;
use App\Http\Resources\V1\ProjectCollection;
use App\Http\Resources\V1\TaskResource;
use App\Http\Resources\V1\TaskCollection;
use App\Http\Requests\V1\StoreProjectRequest;
use App\Http\Requests\V1\UpdateProjectRequest;
use Illuminate\Support\Facades\Auth;
use App\Services\V1\TaskFilter;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $projects = Project::where('user_id', Auth::id())->paginate();
        return new ProjectCollection($projects);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProjectRequest $request)
    {
        $data = $request->validated();

        $project = Project::create([
            'user_id' => Auth::user()->id,
            'name' => $data['name'],
            'description' => $data['description'] ?? null,
        ]);

        return new ProjectResource($project);
    }

    /**
     * Display the specified resource.
     */
    public function show(Project $project)
    {
        if(Auth::user()->id !== $project->user_id){
            return response()->json([
                'status' => 'error',
                'message' => 'not your project',
            ], 403);
        }

        return new ProjectResource($project);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProjectRequest $request, Project $project)
    {
        if(Auth::user()->id !== $project->user_id){
            return response()->json([
                'status' => 'error',
                'message' => 'not your project',
            ], 403);
        }

        $project->update($request->validated());

        return new ProjectResource($project);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Project $project)
    {
        if(Auth::user()->id !== $project->user_id){
            return response()->json([
                'status' => 'error',
                'message' => 'not your project',
            ], 403);
        }

        $project->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Project deleted successfully',
        ], 200);
    }

    /**
     * Get all tasks for a specific project
     */
    public function tasks(Request $request, Project $project)
    {
        if(Auth::user()->id !== $project->user_id){
            return response()->json([
                'status' => 'error',
                'message' => 'not your project',
            ], 403);
        }

        $tasksQuery = Task::where('project_id', $project->id)
            ->where('user_id', Auth::id());

        if ($request->query()) {
            $filter = new TaskFilter($request);
            $tasksQuery = $filter->apply($tasksQuery);
        }

        return new TaskCollection($tasksQuery->paginate());
    }
}
