<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;
use App\Models\Project;
use App\Http\Resources\V1\TaskResource;
use App\Http\Resources\V1\TaskCollection;
use App\Http\Requests\V1\bulkStoreTasks;
use App\Http\Requests\V1\StoreTaskrRequest;
use App\Http\Requests\V1\UpdateTaskrRequest;
use Illuminate\Support\Facades\Auth;
use App\Services\V1\TaskFilter;

class TaskController extends Controller
{
    
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $tasksQuery = Task::where('user_id', Auth::id())
            ->whereHas('project', function($query) {
                $query->where('user_id', Auth::id());
            });

        if ($request->query()) {
            $filter = new TaskFilter($request);
            $tasksQuery = $filter->apply($tasksQuery);
        }

        return new TaskCollection($tasksQuery->paginate());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskrRequest $request)
    {
            $data = $request->validated();

            // Validate that project_id belongs to the authenticated user
            $project = Project::where('id', $data['project_id'])
                ->where('user_id', Auth::id())
                ->first();
            
            if (!$project) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Project not found or does not belong to you',
                ], 403);
            }
    
            $task = Task::create([
                'user_id'    => Auth::user()->id,
                'project_id' => $data['project_id'],
                'title'      => $data['title'],
                'description'=> $data['description']?? null,
                'priority'   => $data['priority'],
                'status'     => $data['status'],
                'due_date'   => $data['due_date']?? null
            ]);

    
       return new TaskResource($task);
    }



    public function BulkStore(bulkStoreTasks $request){
        $tasksData = $request->validated();
        $userId = Auth::id();

        // Validate all project_ids belong to the authenticated user
        $projectIds = array_unique(array_column($tasksData, 'project_id'));
        $validProjects = Project::where('user_id', $userId)
            ->whereIn('id', $projectIds)
            ->pluck('id')
            ->toArray();
        
        $invalidProjects = array_diff($projectIds, $validProjects);
        if (!empty($invalidProjects)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Some projects do not belong to you',
                'invalid_project_ids' => array_values($invalidProjects)
            ], 403);
        }

        foreach($tasksData as &$task){
            $task['user_id'] = $userId;
        }
        
        Task::insert($tasksData);

        return response()->json([
            'message' => count($tasksData) . ' tasks created successfully.'
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Task $task)
    {
        if(Auth::user()->id !== $task->user_id){
            return response()->json([
                'status' => 'error',
                'message' => 'not ur task',
            ], 403);
            
        }

        return new TaskResource($task);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskrRequest $request, Task $task)
    {
        if(Auth::user()->id !== $task->user_id){
            return response()->json([
                'status' => 'error',
                'message' => 'not ur task',
            ], 403);
        }

        $data = $request->validated();

        // Validate that project_id belongs to the authenticated user if provided
        if (isset($data['project_id'])) {
            $project = Project::where('id', $data['project_id'])
                ->where('user_id', Auth::id())
                ->first();
            
            if (!$project) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Project not found or does not belong to you',
                ], 403);
            }
        }

        $task->update($data);

        return new TaskResource($task);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task)
    {
        $task->delete();
    }
}
